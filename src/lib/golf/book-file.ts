import { createServerFn } from "@tanstack/react-start";
import type { BookFile } from "./store";

export const saveBookFile = createServerFn({ method: "POST" })
  .validator((data: BookFile) => data)
  .handler(async ({ data }) => {
    const { writeBook } = await import("./book-file.server");
    await writeBook(data);
    return { ok: true as const };
  });

export const loadBookFile = createServerFn({ method: "GET" }).handler(async () => {
  const { readBook } = await import("./book-file.server");
  return readBook();
});

export function persistBook(book: BookFile) {
  void saveBookFile({ data: book }).catch(() => {
    useNote("The round posted, but the book file on this computer was not written.");
  });
}

function useNote(note: string) {
  void import("./store").then(({ useGolf }) => useGolf.getState().setSheetNote(note));
}
