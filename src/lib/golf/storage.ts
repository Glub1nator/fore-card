import { bookFile, parseBook, useGolf, type BookFile } from "./store";
import { HANDICAP_SHEET_ID } from "./sheet";
import { mergeBooks, sheetIdFromInput, sheetUrl } from "./place";

export { mergeBooks, sheetIdFromInput, sheetUrl };

type BookHandle = FileSystemFileHandle & {
  queryPermission: (descriptor: { mode: "readwrite" }) => Promise<PermissionState>;
  requestPermission: (descriptor: { mode: "readwrite" }) => Promise<PermissionState>;
  createWritable: () => Promise<{ write: (data: string) => Promise<void>; close: () => Promise<void> }>;
};

type PickerWindow = Window & {
  showOpenFilePicker?: (options: {
    multiple: false;
    types: { description: string; accept: Record<string, string[]> }[];
  }) => Promise<BookHandle[]>;
  showSaveFilePicker?: (options: {
    suggestedName: string;
    types: { description: string; accept: Record<string, string[]> }[];
  }) => Promise<BookHandle>;
};

export type StorageKind = "browser" | "file" | "sheet";

export type StorageChoice = {
  kind: StorageKind;
  sheetId: string;
  fileName: string;
};

const CHOICE_KEY = "forecard-storage";

export function readChoice(): StorageChoice {
  try {
    const raw = localStorage.getItem(CHOICE_KEY);
    if (!raw) return blankChoice();
    const data = JSON.parse(raw) as Partial<StorageChoice>;
    const kind = data.kind === "file" || data.kind === "sheet" ? data.kind : "browser";
    return {
      kind,
      sheetId: typeof data.sheetId === "string" && data.sheetId ? data.sheetId : HANDICAP_SHEET_ID,
      fileName: typeof data.fileName === "string" ? data.fileName : "",
    };
  } catch {
    return blankChoice();
  }
}

export function saveChoice(choice: StorageChoice) {
  localStorage.setItem(CHOICE_KEY, JSON.stringify(choice));
}

export function filePickerAvailable(): boolean {
  const picker = window as PickerWindow;
  return typeof picker.showOpenFilePicker === "function" && typeof picker.showSaveFilePicker === "function";
}

export async function createBookFile(): Promise<string> {
  const handle = await (window as PickerWindow).showSaveFilePicker?.({
    suggestedName: "forecard-book.json",
    types: bookTypes(),
  });
  if (!handle) throw new Error("This browser cannot keep a chosen file open.");
  await handle.requestPermission({ mode: "readwrite" });
  await storeHandle(handle);
  await writeHandle(handle, bookFile(useGolf.getState()));
  return handle.name;
}

export async function openBookFile(): Promise<{ book: BookFile; name: string }> {
  const handles = await (window as PickerWindow).showOpenFilePicker?.({ multiple: false, types: bookTypes() });
  const handle = handles?.[0];
  if (!handle) throw new Error("No file was chosen.");
  await handle.requestPermission({ mode: "readwrite" });
  await storeHandle(handle);
  return { book: parseBook(await (await handle.getFile()).text()), name: handle.name };
}

export async function reconnectBookFile(): Promise<BookFile | null> {
  const handle = await readHandle();
  if (!handle) return null;
  const state = await handle.requestPermission({ mode: "readwrite" });
  if (state !== "granted") return null;
  return parseBook(await (await handle.getFile()).text());
}

export async function readGrantedBook(): Promise<BookFile | null> {
  const handle = await readHandle();
  if (!handle) return null;
  if ((await handle.queryPermission({ mode: "readwrite" })) !== "granted") return null;
  return parseBook(await (await handle.getFile()).text());
}

export async function writeBookFile(book: BookFile): Promise<void> {
  const handle = await readHandle();
  if (!handle) return;
  if ((await handle.queryPermission({ mode: "readwrite" })) !== "granted") return;
  await writeHandle(handle, book);
}

function blankChoice(): StorageChoice {
  return { kind: "browser", sheetId: HANDICAP_SHEET_ID, fileName: "" };
}

function bookTypes() {
  return [{ description: "Fore Card book", accept: { "application/json": [".json"] } }];
}

async function writeHandle(handle: BookHandle, book: BookFile) {
  const writable = await handle.createWritable();
  await writable.write(JSON.stringify(book, null, 2));
  await writable.close();
}

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("forecard-files", 1);
    open.onupgradeneeded = () => {
      open.result.createObjectStore("handles");
    };
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
}

async function storeHandle(handle: BookHandle) {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("handles", "readwrite");
    tx.objectStore("handles").put(handle, "book");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function readHandle(): Promise<BookHandle | null> {
  const db = await database();
  const handle = await new Promise<BookHandle | null>((resolve, reject) => {
    const tx = db.transaction("handles", "readonly");
    const request = tx.objectStore("handles").get("book");
    request.onsuccess = () => resolve((request.result as BookHandle | undefined) ?? null);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return handle;
}
