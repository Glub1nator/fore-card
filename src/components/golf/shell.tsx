import type { ReactNode } from "react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/cn";
import { loadBookFile } from "@/lib/golf/book-file";
import { loadHandicapSheet } from "@/lib/golf/sheet";
import { bookFile, useGolf, useGolfReady } from "@/lib/golf/store";
import { mergeBooks, readChoice, readGrantedBook, writeBookFile } from "@/lib/golf/storage";
import { applyMode, modeFrom, saveMode, type ColorMode } from "@/lib/theme";

export function Shell({ children }: { children: ReactNode }) {
  const ready = useGolfReady();
  useEffect(() => {
    if (!ready) return;
    let cancel = false;
    void (async () => {
      try {
        const book = await loadBookFile();
        if (!cancel && book) {
          const state = useGolf.getState();
          const draft = state.draft;
          state.replaceBook(mergeBooks(bookFile(state), book));
          if (draft) useGolf.setState({ draft });
        }
      } catch {
        if (!cancel) useGolf.getState().setSheetNote("The book file on this computer could not be read.");
      }
      if (cancel || readChoice().kind !== "sheet") return;
      try {
        const rows = await loadHandicapSheet(readChoice().sheetId);
        if (!cancel) useGolf.getState().applySheet(rows);
      } catch {
        if (!cancel) {
          useGolf
            .getState()
            .setSheetNote("The handicap sheet did not load. Sign in to Google in this browser, then refresh.");
        }
      }
    })();
    if (readChoice().kind === "file") {
      void readGrantedBook()
        .then((book) => {
          if (cancel || !book) {
            if (!cancel && !book) {
              useGolf.getState().setSheetNote("Open the book file once so this browser can keep saving to it.");
            }
            return;
          }
          const state = useGolf.getState();
          const draft = state.draft;
          const merged = mergeBooks(bookFile(state), book);
          state.replaceBook(merged);
          if (draft) useGolf.setState({ draft });
          return writeBookFile(merged);
        })
        .catch(() => {
          if (!cancel) useGolf.getState().setSheetNote("The book file could not be read.");
        });
    }
    let timer = 0;
    const unsub = useGolf.subscribe((state, previous) => {
      if (readChoice().kind !== "file") return;
      if (
        state.ledger === previous.ledger &&
        state.rounds === previous.rounds &&
        state.roster === previous.roster &&
        state.courses === previous.courses
      ) {
        return;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void writeBookFile(bookFile(useGolf.getState()));
      }, 400);
    });
    return () => {
      cancel = true;
      unsub();
      window.clearTimeout(timer);
    };
  }, [ready]);
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="block">
            <p className="font-display text-2xl leading-none text-ink">Fore Card</p>
            <p className="mt-1 text-xs tracking-wide text-muted uppercase">Foresight league</p>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-medium">
            <ThemeToggle />
            <Link
              to="/"
              className="rounded-full px-3 py-2 text-muted"
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-bg text-ink" }}
            >
              Handicaps
            </Link>
            <Link
              to="/play"
              className="rounded-full px-3 py-2 text-muted"
              activeProps={{ className: "bg-bg text-ink" }}
            >
              Round
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto min-w-0 max-w-5xl px-4 py-6">
        {ready ? children : <p className="text-muted">Opening the card…</p>}
      </main>
    </div>
  );
}

export function Button({
  variant = "solid",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "solid" && "bg-fairway text-on-fairway hover:bg-ink hover:text-bg",
        variant === "ghost" && "border border-line bg-surface text-ink hover:bg-bg",
        variant === "danger" && "text-ink underline decoration-line underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("flex flex-col gap-1 text-sm text-muted", className)}>
      <span>{label}</span>
      {children}
    </label>
  );
}

export const controlClass =
  "h-11 rounded-xl border border-line bg-surface px-3 text-base text-ink tabular-nums";

function ThemeToggle() {
  const [mode, setMode] = useState<ColorMode>("light");
  useLayoutEffect(() => {
    const current = modeFrom();
    applyMode(current);
    setMode(current);
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (new URLSearchParams(window.location.search).get("dark")) return;
      const saved = window.localStorage.getItem("forecard-color-mode");
      if (saved === "dark" || saved === "light") return;
      const next: ColorMode = query.matches ? "dark" : "light";
      applyMode(next);
      setMode(next);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  const dark = mode === "dark";
  return (
    <button
      type="button"
      className="theme-toggle min-h-11 rounded-full border border-line bg-bg px-3 text-ink"
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => {
        const next: ColorMode = document.documentElement.classList.contains("dark") ? "light" : "dark";
        saveMode(next);
        applyMode(next);
        setMode(next);
      }}
    >
      <span className="hidden sm:inline">{dark ? "Light mode" : "Dark mode"}</span>
      <span className="sm:hidden">{dark ? "Light" : "Dark"}</span>
    </button>
  );
}
