import { browser } from "$app/environment";
import { derived, get, writable } from "svelte/store";
import { CUBE_TYPE_MAP, DEFAULT_SESSIONS, SG } from "./consts";
import { type CubeType, type Session, type TimeMod, type TimerInputMode } from "./types";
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

// Timer input mode ("timer" | "typing"), synced with localStorage
const getInitialInputMode = (): TimerInputMode => {
  if (!browser) return "timer";
  const stored = localStorage.getItem("inputMode");
  return stored === "typing" ? "typing" : "timer";
};

export let inputMode = writable<TimerInputMode>(getInitialInputMode());
inputMode.subscribe((value: TimerInputMode) => {
  if (!browser) return;
  localStorage.setItem("inputMode", value);
});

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

/* ----- Session management helpers ----- */
export const getNextSessionName = (existingSessions: Session[] = get(sessions)): string => {
  const existingNames = new Set(existingSessions.map((s) => s.name.trim().toLowerCase()));
  let num = existingSessions.length + 1;
  while (existingNames.has(`session ${num}`)) {
    num += 1;
  }
  return `Session ${num}`;
};

export const generateScrambleForCube = (cube: CubeType) => {
  scramble.set(SG.setType(CUBE_TYPE_MAP[cube]).get(1)[0].scramble_string);
};

export const addSolve = (time: number, timeMod: TimeMod = "None", timestamp: Date = new Date()) => {
  const currentIndex = get(chosenSession);
  const currentScramble = get(scramble);
  const nextTimerOption = timeMod === "+2" ? 1 : timeMod === "DNF" ? 2 : 0;
  timerOption.set(nextTimerOption);
  sessions.update((list) => {
    if (!list[currentIndex]) return list;
    list[currentIndex] = {
      ...list[currentIndex],
      solves: [
        {
          scramble: currentScramble,
          time,
          timeMod,
          timestamp,
        },
        ...list[currentIndex].solves,
      ],
    };
    return [...list];
  });
  const current = get(sessions)[currentIndex];
  if (current) {
    generateScrambleForCube(current.cube);
  }
};

export const deleteLastSolve = () => {
  const currentIndex = get(chosenSession);
  const list = get(sessions);
  if (!list[currentIndex] || list[currentIndex].solves.length === 0) return;

  popoverIndex.set(undefined);
  hoveredIndex.set(undefined);

  const nextSolves = list[currentIndex].solves.slice(1);
  sessions.update((all) => {
    if (!all[currentIndex]) return all;
    all[currentIndex] = {
      ...all[currentIndex],
      solves: nextSolves,
    };
    return [...all];
  });

  const nextMod = nextSolves[0]?.timeMod;
  timerOption.set(nextMod === "+2" ? 1 : nextMod === "DNF" ? 2 : 0);
};

const resetActiveSolveUi = () => {
  popoverIndex.set(undefined);
  hoveredIndex.set(undefined);
  timerOption.set(0);
};

export const selectSession = (index: number) => {
  const list = get(sessions);
  if (index < 0 || index >= list.length) return;
  chosenSession.set(index);
  resetActiveSolveUi();
  generateScrambleForCube(list[index].cube);
};

export const createSession = (options: { name?: string; cube?: CubeType } = {}) => {
  const list = get(sessions);
  const trimmedName = options.name?.trim() ?? "";
  const name = trimmedName || getNextSessionName(list);
  const cube: CubeType = options.cube ?? "3x3";
  const newSession: Session = {
    name,
    cube,
    solves: [],
  };
  sessions.set([newSession, ...list]);
  chosenSession.set(0);
  resetActiveSolveUi();
  generateScrambleForCube(cube);
};

export const renameSession = (index: number, name: string) => {
  sessions.update((list) => {
    if (!list[index]) return list;
    const trimmed = name.trim();
    list[index] = {
      ...list[index],
      name: trimmed || "[no name]",
    };
    return [...list];
  });
};

export const setSessionCube = (index: number, cube: CubeType) => {
  sessions.update((list) => {
    if (!list[index]) return list;
    list[index] = {
      ...list[index],
      cube,
    };
    return [...list];
  });
  generateScrambleForCube(cube);
};

export const clearSessionSolves = (index: number) => {
  sessions.update((list) => {
    if (!list[index]) return list;
    list[index] = {
      ...list[index],
      solves: [],
    };
    return [...list];
  });
  resetActiveSolveUi();
};

export const deleteSession = (index: number) => {
  const list = get(sessions);
  if (index < 0 || index >= list.length) return;

  resetActiveSolveUi();

  if (list.length <= 1) {
    const fresh: Session = {
      name: "Session 1",
      cube: "3x3",
      solves: [],
    };
    sessions.set([fresh]);
    chosenSession.set(0);
    generateScrambleForCube(fresh.cube);
    return;
  }

  const nextList = list.filter((_, i) => i !== index);
  const currentChosen = get(chosenSession);
  let nextChosen = currentChosen;
  if (currentChosen === index) {
    nextChosen = Math.min(index, nextList.length - 1);
  } else if (currentChosen > index) {
    nextChosen = currentChosen - 1;
  }

  sessions.set(nextList);
  chosenSession.set(nextChosen);
  generateScrambleForCube(nextList[nextChosen].cube);
};
