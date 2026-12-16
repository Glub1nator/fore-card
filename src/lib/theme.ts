export type ColorMode = "dark" | "light";

export const COLOR_MODE_KEY = "forecard-color-mode";

const THEME_COLOR: Record<ColorMode, string> = {
  light: "#efe8d8",
  dark: "#101613",
};

export function readSavedMode(): ColorMode | null {
  try {
    const saved = localStorage.getItem(COLOR_MODE_KEY);
    return saved === "dark" || saved === "light" ? saved : null;
  } catch {
    return null;
  }
}

export function systemMode(): ColorMode {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Query `dark=1` / `dark=0` wins, then the saved choice, then the operating system. */
export function modeFrom(): ColorMode {
  const query = new URLSearchParams(window.location.search).get("dark");
  if (query === "1") return "dark";
  if (query === "0") return "light";
  return readSavedMode() ?? systemMode();
}

export function applyMode(mode: ColorMode) {
  document.documentElement.classList.toggle("dark", mode === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[mode]);
}

export function saveMode(mode: ColorMode) {
  try {
    localStorage.setItem(COLOR_MODE_KEY, mode);
  } catch {
    /* private mode */
  }
}
