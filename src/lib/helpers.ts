import type { Solve } from "./types";


export const msToString = (ms: number) => {
  if (ms === Infinity) {
    return "DNF";
  }
  const totalCentis = Math.floor(Math.max(0, ms) / 10);
  const hundredths = totalCentis % 100;
  const totalSecs = Math.floor(totalCentis / 100);
  const secs = totalSecs % 60;
  const mins = Math.floor(totalSecs / 60);

  const hundredthsStr = String(hundredths).padStart(2, "0");
  if (mins > 0) {
    return `${mins}:${String(secs).padStart(2, "0")}.${hundredthsStr}`;
  }
  return `${secs}.${hundredthsStr}`;
}

export const dateToString = (date: Date) => {
  if (date === undefined) {
    return "N/A";
  }
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = d.getHours();
  const minutes = d.getMinutes();

  const dayStr = day < 10 ? `0${day}` : `${day}`;
  const monthStr = month < 10 ? `0${month}` : `${month}`;
  const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;

  let str = `${year}-${monthStr}-${dayStr} at ${(hours - 1) % 12 + 1}:${minutesStr}`;
  if (hours < 12) {
    return `${str}am`;
  }
  return `${str}pm`;
}

export const getAdjustedTime = (solve: Solve) => {
  if (solve.timeMod === "DNF") return Infinity;
  else if (solve.timeMod === "+2") return solve.time + 2000;
  return solve.time;
}

export const filterOutDNF = (solves: Solve[]) => {
  return solves.filter(s => s.timeMod !== "DNF");
}

export const getGlobalMean = (solves: Solve[]) => {
  const filtered = filterOutDNF(solves);
  if (filtered.length === 0) {
    return undefined;
  }
  return filtered
    .map(s => getAdjustedTime(s))
    .reduce((a, b) => a + b)
    / filtered.length;
}

export const getStandardDeviation = (solves: Solve[]) => {
  const filtered = filterOutDNF(solves);
  const mean = getGlobalMean(filtered);
  if (mean === undefined) {
    return undefined;
  }
  return Math.sqrt(filtered
    .map(s => {
      const deviation = getAdjustedTime(s) - mean;
      return deviation*deviation;
    })
    .reduce((a, b) => a + b)
    / filtered.length);
}

const removeOutliers = (times: number[]) => {
  const n = times.length;
  const numOutliers = getNumOutliers(n);
  return times.toSorted((a, b) => a - b).slice(numOutliers, n - numOutliers);
}

const getNumOutliers = (n: number) => {
  if (n <= 3) {
    return 0;
  }
  return Math.ceil(n * 0.05);
}

export const getNSolves = (solves: Solve[], index: number, n: number) => {
  if (index + n > solves.length) {
    return undefined;
  }
  return solves.slice(index, index + n);
}

export const avgOfN = (solves: Solve[], index: number, n: number) => {
  const window = getNSolves(solves, index, n);
  if (window === undefined) {
    return undefined;
  }
  const windowTimes = window.map(a => getAdjustedTime(a));
  const countedTimes = removeOutliers(windowTimes);
  const sum = countedTimes.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(sum)) {
    return Infinity;
  }
  return Math.floor(sum / countedTimes.length);
}

export const getAvgInfo = (solves: Solve[], index: number) => {
  return {
    ao5: avgOfN(solves, index, 5),
    ao12: avgOfN(solves, index, 12),
    ao100: avgOfN(solves, index, 100),
  };
}

export const getPbAvgsOfN = (solves: Solve[], n: number) => {
  let pbs = Array(solves.length).fill(false);
  let bestSoFar = Infinity;
  for (let i = solves.length - n; i >= 0; i--) {
    const aoN = avgOfN(solves, i, n);
    if (aoN !== undefined && aoN < bestSoFar) {
      pbs[i] = true;
      bestSoFar = aoN;
    }
  }
  return pbs;
}

export const getPbAvgOfNSolves = (solves: Solve[], n: number) => {
  let bestSoFar = Infinity;
  let startIndex = undefined;
  for (let i = solves.length - n; i >= 0; i--) {
    const aoN = avgOfN(solves, i, n);
    if (aoN !== undefined && aoN < bestSoFar) {
      bestSoFar = aoN;
      startIndex = solves.length - i;
    }
  }
  if (startIndex === undefined) {
    return undefined;
  }
  return {
    time: bestSoFar,
    timeStr: msToString(bestSoFar),
    index: startIndex,
  };
}

export const getBPA = (solves: Solve[]) => {
  if (solves.length < 4) {
    return undefined;
  }
  const best3 = solves.slice(0, 4).map(s => getAdjustedTime(s)).toSorted((a, b) => a - b).slice(0, 3);
  const sum = best3.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(sum)) {
    return Infinity;
  }
  return Math.floor(sum / 3);
}

export const getWPA = (solves: Solve[]) => {
  if (solves.length < 4) {
    return undefined;
  }
  const worst3 = solves.slice(0, 4).map(s => getAdjustedTime(s)).toSorted((a, b) => a - b).slice(1, 4);
  const sum = worst3.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(sum)) {
    return Infinity;
  }
  return Math.floor(sum / 3);
}

export const MAX_TYPED_TIME_DIGITS = 6;

export const normalizeTypedDigits = (raw: string): string => {
  return raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, MAX_TYPED_TIME_DIGITS);
};

export const formatTypedDigits = (digits: string): string => {
  const clean = normalizeTypedDigits(digits);
  if (clean.length === 0) return "";
  if (clean.length === 1) return `0.0${clean}`;
  if (clean.length === 2) return `0.${clean}`;
  if (clean.length <= 4) {
    return `${clean.slice(0, -2)}.${clean.slice(-2)}`;
  }
  return `${clean.slice(0, -4)}:${clean.slice(-4, -2)}.${clean.slice(-2)}`;
};

export type ParsedTypedTime =
  | { valid: true; ms: number; formatted: string }
  | { valid: false; error: string };

export const parseTypedDigitsToMs = (digits: string): ParsedTypedTime => {
  const clean = normalizeTypedDigits(digits);
  if (clean.length === 0) {
    return { valid: false, error: "Enter a time greater than 0.00" };
  }

  const hundredths = parseInt(clean.slice(-2), 10);
  const secs = clean.length > 2 ? parseInt(clean.slice(-4, -2), 10) : 0;
  const mins = clean.length > 4 ? parseInt(clean.slice(0, -4), 10) : 0;

  if (clean.length > 4 && secs >= 60) {
    return { valid: false, error: "Seconds must be under 60" };
  }

  const ms = (mins * 60 + secs) * 1000 + hundredths * 10;
  return {
    valid: true,
    ms,
    formatted: msToString(ms),
  };
};
