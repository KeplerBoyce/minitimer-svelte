import { browser } from "$app/environment";
import { derived, writable } from "svelte/store";
import { DEFAULT_SESSIONS, SG } from "./consts";
import { type Session } from "./types";
import { getPbAvgsOfN } from "./helpers";


/* ----- Writable stores (synced with localStorage) ----- */
// Scramble text
export let scramble = writable<string>(browser && localStorage.scramble
  ? localStorage.scramble
  : SG.get(1)[0].scramble_string); 
scramble.subscribe((value: string) => {
  if (!browser) return;
  localStorage.scramble = value;
});

// Array of session objects
export let sessions = writable<Session[]>(browser && localStorage.sessions
  ? JSON.parse(localStorage.sessions)
  : DEFAULT_SESSIONS);
sessions.subscribe((value: Session[]) => {
  if (!browser) return;
  localStorage.sessions = JSON.stringify(value);
});

// Index of chosen session inside of "sessions"
export let chosenSession = writable<number>(browser && localStorage.chosenSession
  ? JSON.parse(localStorage.chosenSession)
  : 0);
chosenSession.subscribe((value: number) => {
  if (!browser) return;
  localStorage.chosenSession = JSON.stringify(value);
});

// Selected timer option: 0 = none, 1 = +2, 2 = DNF
export let timerOption = writable<number>(browser && localStorage.timerOption
  ? JSON.parse(localStorage.timerOption)
  : 0);
timerOption.subscribe((value: number) => {
  if (!browser) return;
  localStorage.timerOption = JSON.stringify(value);
});

// Index of selected solve, undefined if no solve is selected
export let popoverIndex = writable<number | undefined>(undefined);
export let hoveredIndex = writable<number | undefined>(undefined);

// Mobile sidebar drawer open state
export let sidebarOpen = writable<boolean>(false);

// True while the timer is holding or actively running
export let timerActive = writable<boolean>(false);

// Theme ("light" | "dark"), synced with <html>.dark and localStorage
export type Theme = "light" | "dark";

const getInitialTheme = (): Theme => {
  if (!browser) return "light";
  if (document.documentElement.classList.contains("dark")) return "dark";
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export let theme = writable<Theme>(getInitialTheme());

export const toggleTheme = () => {
  theme.update((current) => {
    const next: Theme = current === "dark" ? "light" : "dark";
    if (browser) {
      document.documentElement.classList.toggle("dark", next === "dark");
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", next === "dark" ? "#1e293b" : "#ffffff");
      }
      localStorage.setItem("theme", next);
    }
    return next;
  });
};

/* ----- Derived stores ----- */
export let session = derived([sessions, chosenSession], ([$sessions, $chosenSession]) => {
  return $sessions[$chosenSession];
});

export let pbSingles = derived([sessions, chosenSession], ([$sessions, $chosenSession]) => {
  return getPbAvgsOfN($sessions[$chosenSession].solves, 1);
});

export let pbAo5s = derived([sessions, chosenSession], ([$sessions, $chosenSession]) => {
  return getPbAvgsOfN($sessions[$chosenSession].solves, 5);
});
