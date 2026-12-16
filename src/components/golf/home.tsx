import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { format, parseISO } from "date-fns";
import { fmtDiff, fmtIndex, fmtMoney, formatLabel } from "@/lib/golf/engine";
import { bookFile, parseBook, useGolf } from "@/lib/golf/store";
import { indexFor, scoreCard, sheetRow } from "@/lib/golf/view";
import {
  createBookFile,
  filePickerAvailable,
  mergeBooks,
  openBookFile,
  readChoice,
  reconnectBookFile,
  saveChoice,
  sheetIdFromInput,
  sheetUrl,
  type StorageChoice,
} from "@/lib/golf/storage";
import { loadHandicapSheet } from "@/lib/golf/sheet";
import { cn } from "@/lib/cn";
import { Button, controlClass } from "./shell";

function pretty(date: string) {
  return format(parseISO(date), "MMM d, yyyy");
}

export function Home() {
  const ledger = useGolf((state) => state.ledger);
  const roster = useGolf((state) => state.roster);
  const draft = useGolf((state) => state.draft);
  const rounds = useGolf((state) => state.rounds);
  const receipt = useGolf((state) => state.receipt);
  const dismissReceipt = useGolf((state) => state.dismissReceipt);
  const removeRound = useGolf((state) => state.removeRound);
  const sheetNote = useGolf((state) => state.sheetNote);
  const replaceBook = useGolf((state) => state.replaceBook);
  const fileRef = useRef<HTMLInputElement>(null);
  const [choice, setChoice] = useState<StorageChoice>(() => readChoice());
  const [sheetInput, setSheetInput] = useState(() => readChoice().sheetId);
  const [pendingBook, setPendingBook] = useState<string | null>(null);
  const [bookNote, setBookNote] = useState("");

  const players = [...roster].sort((a, b) => {
    const ai = indexFor(ledger, a).index;
    const bi = indexFor(ledger, b).index;
    if (ai == null && bi == null) return a.localeCompare(b);
    if (ai == null) return 1;
    if (bi == null) return -1;
    return ai - bi;
  });

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl text-ink">The book</h1>
          <p className="mt-2 max-w-xl text-muted">
            Score the round, then post it. Each gross becomes a differential and the index rebuilds
            from the best of the last 20. Posting a round writes data/forecard-book.json in the app folder.
          </p>
          {sheetNote ? <p className="mt-2 max-w-xl text-sm text-muted">{sheetNote}</p> : null}
        </div>
        <Link to="/play">
          <Button>{draft ? "Resume the card" : "Start a round"}</Button>
        </Link>
      </section>

      {receipt ? (
        <section className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl">Posted</h2>
              <p className="text-sm text-muted">
                {pretty(receipt.date)} · {receipt.course} · {receipt.pin} pins
              </p>
            </div>
            <Button variant="ghost" onClick={dismissReceipt}>
              Dismiss
            </Button>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {receipt.lines.map((line) => (
              <li key={line.player} className="flex items-baseline justify-between gap-3 py-2">
                <span className="font-medium">{line.player}</span>
                <span className="text-sm text-muted tabular-nums">
                  {line.score}
                  {line.adjusted != null && line.adjusted !== line.score ? ` shot, ${line.adjusted} posted` : ""} ·
                  diff {fmtDiff(line.differential)} · {fmtIndex(line.before)} →{" "}
                  <span className="text-ink">{fmtIndex(line.after)}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            That post lives in this browser. It does not write the Google Sheet. Paste the rows
            below into Handicap Input only if you still want the sheet, and fix column I to{" "}
            <span className="text-ink">=ROUND((H2-F2+IF(G2="Easy",1,IF(G2="Hard",-1,0)))*113/E2,1)</span>{" "}
            so slope is actually applied.
          </p>
          <Button
            variant="ghost"
            className="mt-3"
            onClick={() => {
              const rows = ledger.filter(
                (entry) => entry.roundId === receipt.roundId || entry.id === receipt.roundId,
              );
              const text = (rows.length ? rows.map(sheetRow) : []).join("\n");
              void navigator.clipboard?.writeText(text);
            }}
          >
            Copy rows
          </Button>
        </section>
      ) : null}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {players.map((name) => {
          const result = indexFor(ledger, name);
          return (
            <Link
              key={name}
              to="/players/$name"
              params={{ name }}
              className="rounded-2xl border border-line bg-surface p-4 transition-colors duration-200 hover:border-fairway-ink"
            >
              <p className="text-sm text-muted">{name}</p>
              <p className="mt-2 font-display text-5xl leading-none tabular-nums text-ink">
                {fmtIndex(result.index)}
              </p>
              <p className="mt-3 text-sm text-muted">
                {result.index == null
                  ? `${result.n} of 3 scores`
                  : `best ${result.k} of ${result.n}${result.adj ? `, ${result.adj}` : ""}${result.cap ? ` · ${result.cap} cap` : ""}`}
              </p>
            </Link>
          );
        })}
      </section>

      {rounds.length > 0 ? (
        <section>
          <h2 className="font-display text-2xl">Posted cards</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {rounds.map((round) => {
              const scored = scoreCard(
                {
                  date: round.date,
                  course: round.course,
                  pin: round.pin,
                  format: round.format,
                  stake: round.stake,
                  holes: round.holes,
                  players: round.players.map((player) => ({
                    ...player,
                    courseHandicap: String(player.courseHandicap),
                  })),
                  wolf: round.wolf ?? null,
                },
                ledger.filter((entry) => entry.roundId !== round.id),
              );
              return (
                <li key={round.id} className="rounded-2xl border border-line bg-surface px-4 py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-medium">
                      {pretty(round.date)} · {round.course}
                    </p>
                    <button
                      className="text-sm text-muted underline decoration-line underline-offset-4"
                      onClick={() => removeRound(round.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {formatLabel(round.format)} · {round.pin} pins · ${round.stake}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm tabular-nums">
                    {scored.players.map((player) => (
                      <li key={player.name}>
                        {player.name} {player.gross}{" "}
                        <span className="text-muted">{fmtMoney(player.money)}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <details className="rounded-2xl border border-line bg-surface p-4">
        <summary className="cursor-pointer font-medium">How a finished round hits the handicap</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
          <li>Enter gross scores. Strokes come off the low course handicap, on the stroke-index holes.</li>
          <li>Post the round. The differential uses that gross, the tee, and the pins.</li>
          <li>
            Differential = (score − rating + pin) × 113 / slope, rounded to the nearest tenth. Easy
            pins add a stroke, hard pins take one off. That pin tweak is ours. The public system has
            no playing-conditions number indoors, and it does not use the old 0.96 bonus.
          </li>
          <li>
            The index is the average of the best scores in the last 20: 8 of 20, 7 of 19, down to the
            best of 3. Three scores subtract 2. Four scores subtract 1. Six scores average the best
            two, then subtract 1. A score 7.0 or more better than the index that day takes another
            1.0 off (2.0 if it was 10.0 better) while it sits in the last 20. A rise of more than 3
            above the low index of the past year is cut in half, and the index cannot finish more
            than 5 above that low.
          </li>
          <li>
            Course handicap is index × (slope / 113) + (rating − par), rounded to a whole number.
          </li>
        </ol>
      </details>

      <section className="rounded-2xl border border-line bg-surface p-4">
        <h2 className="font-display text-2xl">Where the book is kept</h2>
        <p className="mt-2 text-sm text-muted">
          This browser keeps a copy either way. A file or a Google Sheet is the copy that can move to another computer.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {(
            [
              ["browser", "This browser"],
              ["file", "A file"],
              ["sheet", "A Google Sheet"],
            ] as const
          ).map(([kind, label]) => (
            <button
              key={kind}
              type="button"
              className={cn(
                "min-h-11 rounded-full px-3 text-sm",
                choice.kind === kind ? "bg-fairway text-on-fairway" : "border border-line",
              )}
              onClick={() => {
                if (kind === "browser") {
                  const next = { ...choice, kind };
                  saveChoice(next);
                  setChoice(next);
                  setBookNote("Scores stay in this browser.");
                }
                if (kind === "sheet") setChoice({ ...choice, kind });
                if (kind === "file") setChoice({ ...choice, kind });
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {choice.kind === "browser" ? (
          <p className="mt-3 text-sm text-muted">
            Clearing this browser clears the book. Download a copy if you want one outside the browser.
          </p>
        ) : null}

        {choice.kind === "file" ? (
          <div className="mt-3 flex flex-col gap-3">
            <p className="text-sm text-muted">
              {filePickerAvailable()
                ? "The app reads this file when it opens and saves into it after every change. Put it in a folder you can copy, or in a folder that syncs."
                : "This browser cannot keep a chosen file open. Download a copy instead, and load it on the other computer."}
            </p>
            {choice.fileName ? <p className="text-sm">Saving to {choice.fileName}</p> : null}
            <div className="flex flex-wrap gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  void createBookFile()
                    .then((name) => {
                      const next = { ...choice, kind: "file" as const, fileName: name };
                      saveChoice(next);
                      setChoice(next);
                      setBookNote(`Saving to ${name}.`);
                    })
                    .catch(() => setBookNote("The file was not created."));
                }}
              >
                Create a file
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  void openBookFile()
                    .then(async ({ book, name }) => {
                      const merged = mergeBooks(bookFile(useGolf.getState()), book);
                      replaceBook(merged);
                      const next = { ...choice, kind: "file" as const, fileName: name };
                      saveChoice(next);
                      setChoice(next);
                      setBookNote(`Opened ${name}. ${merged.ledger.length} scores.`);
                    })
                    .catch(() => setBookNote("That file was not opened."));
                }}
              >
                Open a file
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  void reconnectBookFile()
                    .then((book) => {
                      if (!book) {
                        setBookNote("Choose the book file again.");
                        return;
                      }
                      const merged = mergeBooks(bookFile(useGolf.getState()), book);
                      replaceBook(merged);
                      setBookNote(`Reconnected. ${merged.ledger.length} scores.`);
                    })
                    .catch(() => setBookNote("The book file could not be read."));
                }}
              >
                Reconnect
              </Button>
            </div>
          </div>
        ) : null}

        {choice.kind === "sheet" ? (
          <div className="mt-3 flex flex-col gap-3">
            <p className="text-sm text-muted">
              Every computer that uses this link reads the same handicaps when the app opens. Hole-by-hole cards stay on the computer that posted them. Sign in to Google in this browser.
            </p>
            <input
              className={controlClass}
              value={sheetInput}
              onChange={(event) => setSheetInput(event.target.value)}
              placeholder="Paste the Google Sheet link"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  const id = sheetIdFromInput(sheetInput);
                  if (!id) {
                    setBookNote("Paste the link to the Google Sheet.");
                    return;
                  }
                  const next = { ...choice, kind: "sheet" as const, sheetId: id };
                  saveChoice(next);
                  setChoice(next);
                  setSheetInput(id);
                  void loadHandicapSheet(id)
                    .then((rows) => {
                      useGolf.getState().applySheet(rows);
                      setBookNote(rows.length ? `Read ${rows.length} scores from the sheet.` : "The sheet had no scores.");
                    })
                    .catch(() => setBookNote("The handicap sheet did not load. Sign in to Google in this browser, then try again."));
                }}
              >
                Use this sheet
              </Button>
              <a className="inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4" href={sheetUrl(choice.sheetId)} target="_blank" rel="noreferrer">
                Open the sheet
              </a>
            </div>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="ghost"
            onClick={() => {
              const file = bookFile(useGolf.getState());
              const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "forecard-book.json";
              link.click();
              URL.revokeObjectURL(url);
              setBookNote(`Saved ${file.ledger.length} scores.`);
            }}
          >
            Download a copy
          </Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            Load a copy
          </Button>
          {choice.kind === "sheet" ? (
            <Button
              variant="ghost"
              onClick={() => {
                const rows = ledger.filter((entry) => entry.origin !== "sheet");
                const text = rows.map(sheetRow).join("\n");
                void navigator.clipboard?.writeText(text);
                setBookNote(rows.length ? `Copied ${rows.length} scores that are not on the sheet yet.` : "Every score here is already on the sheet.");
              }}
            >
              Copy scores for the sheet
            </Button>
          ) : null}
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              void file.text().then((text) => {
                try {
                  parseBook(text);
                  setPendingBook(text);
                  setBookNote("");
                } catch {
                  setBookNote("That file is not a book from this app.");
                }
              });
            }}
          />
        </div>
        {pendingBook ? (
          <div className="mt-3 flex flex-col gap-3 rounded-xl border border-line p-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">Replace the book on this computer with this file? The current scores will be dropped.</p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  try {
                    const book = parseBook(pendingBook);
                    replaceBook(book);
                    setPendingBook(null);
                    setBookNote(`Loaded ${book.ledger.length} scores.`);
                  } catch {
                    setBookNote("That file is not a book from this app.");
                  }
                }}
              >
                Replace book
              </Button>
              <Button variant="ghost" onClick={() => setPendingBook(null)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : null}
        {bookNote ? <p className="mt-2 text-sm text-muted">{bookNote}</p> : null}
      </section>
    </div>
  );
}
