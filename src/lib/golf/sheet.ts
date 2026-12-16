import type { LedgerEntry, Pin } from "./seed";

/** Empty until someone pastes their own sheet link on the home page. */
export const HANDICAP_SHEET_ID = "";

type Cell = { v?: string | number | null; f?: string | null } | null;

export type GvizTable = {
  status?: string;
  table?: {
    cols?: { label?: string }[];
    rows?: { c?: Cell[] }[];
  };
};

export function parseGviz(payload: GvizTable): LedgerEntry[] {
  if (payload.status && payload.status !== "ok") return [];
  const cols = payload.table?.cols ?? [];
  const index = new Map<string, number>();
  cols.forEach((col, i) => index.set((col.label ?? "").trim().toLowerCase(), i));
  const at = (cells: Cell[] | undefined, name: string) => cells?.[index.get(name) ?? -1] ?? null;
  const rows: LedgerEntry[] = [];
  for (const row of payload.table?.rows ?? []) {
    const cells = row.c;
    const player = text(at(cells, "player"));
    const course = text(at(cells, "course"));
    const date = cellDate(at(cells, "date"));
    const score = number(at(cells, "score"));
    const slope = number(at(cells, "slope"));
    const rating = number(at(cells, "rating"));
    if (!player || !course || !date || score == null || slope == null || rating == null) continue;
    const pin = pinOf(text(at(cells, "pin")));
    rows.push({
      id: `sheet-${date}-${player}-${course}-${rows.length + 1}`,
      roundId: `sheet-${date}-${course}`,
      date,
      player,
      course,
      tee: text(at(cells, "tee")) || "Tee",
      slope,
      rating,
      pin,
      score,
      origin: "sheet",
    });
  }
  return rows;
}

export function loadHandicapSheet(id = HANDICAP_SHEET_ID): Promise<LedgerEntry[]> {
  return new Promise((resolve, reject) => {
    const google = ((window as Window & { google?: GvizHost }).google ??= {});
    google.visualization ??= {};
    google.visualization.Query ??= {};
    const previous = google.visualization.Query.setResponse;
    const script = document.createElement("script");
    let settled = false;
    const finish = (rows: LedgerEntry[] | null, error?: Error) => {
      if (settled) return;
      settled = true;
      script.remove();
      if (previous) google.visualization!.Query!.setResponse = previous;
      else delete google.visualization!.Query!.setResponse;
      if (error) reject(error);
      else resolve(rows ?? []);
    };
    google.visualization.Query.setResponse = (payload: GvizTable) => finish(parseGviz(payload));
    script.src = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent("Handicap Input")}&t=${Date.now()}`;
    script.async = true;
    script.onerror = () => finish(null, new Error("The handicap sheet did not load."));
    document.body.appendChild(script);
  });
}

type GvizHost = {
  visualization?: {
    Query?: { setResponse?: (payload: GvizTable) => void };
  };
};

function text(cell: Cell): string {
  if (!cell) return "";
  if (typeof cell.v === "string" || typeof cell.v === "number") return String(cell.v).trim();
  return (cell.f ?? "").trim();
}

function number(cell: Cell): number | null {
  if (!cell) return null;
  const raw = typeof cell.v === "number" ? cell.v : typeof cell.v === "string" ? Number(cell.v) : Number(cell.f);
  return Number.isFinite(raw) ? raw : null;
}

function pinOf(value: string): Pin {
  if (value === "Easy" || value === "Hard" || value === "Medium") return value;
  return "Medium";
}

function cellDate(cell: Cell): string | null {
  if (!cell) return null;
  if (typeof cell.v === "string") {
    const match = /Date\((\d+),(\d+),(\d+)\)/.exec(cell.v);
    if (match) {
      const year = match[1];
      const month = String(Number(match[2]) + 1).padStart(2, "0");
      const day = String(Number(match[3])).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }
  }
  if (typeof cell.v === "number") {
    const ms = Date.UTC(1899, 11, 30) + Math.round(cell.v) * 86_400_000;
    return new Date(ms).toISOString().slice(0, 10);
  }
  const shown = cell.f ?? (typeof cell.v === "string" ? cell.v : "");
  const parsed = new Date(shown);
  if (Number.isNaN(parsed.getTime())) return null;
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${parsed.getFullYear()}-${month}-${day}`;
}
