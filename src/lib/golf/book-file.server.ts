import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseBook, type BookFile } from "./store";

const filePath = path.join(process.cwd(), "data", "forecard-book.json");

export async function writeBook(book: BookFile): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.tmp`;
  await writeFile(tmp, JSON.stringify(book, null, 2));
  await unlink(filePath).catch(() => undefined);
  await rename(tmp, filePath);
}

export async function readBook(): Promise<BookFile | null> {
  try {
    return parseBook(await readFile(filePath, "utf8"));
  } catch {
    return null;
  }
}
