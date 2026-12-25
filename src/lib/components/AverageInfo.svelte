<script lang="ts">
  import { session } from "$lib/state";
  import { avgOfN, msToString, getBPA, getWPA } from "$lib/helpers";

  const COL_CLASS = "flex flex-col items-center min-w-0 sm:min-w-12";
  const HEADING_CLASS = "font-bold text-xs sm:text-sm";
  const TIME_CLASS = "text-sm sm:text-xl tabular-nums";
  const DIFF_BASE_CLASS = "text-xs sm:text-sm tabular-nums";

  const getBPAString = () => {
    const bpa = getBPA($session.solves);
    if (bpa === undefined) {
      return "-";
    }
    return msToString(bpa);
  };

  const getWPAString = () => {
    const wpa = getWPA($session.solves);
    if (wpa === undefined) {
      return "-";
    }
    return msToString(wpa);
  };

  const getAoN = (n: number) => {
    const aoN = avgOfN($session.solves, 0, n);
    if (aoN === undefined) {
      return "-";
    }
    return msToString(aoN);
  };

  const getAoNDiff = (n: number) => {
    const currAoN = avgOfN($session.solves, 0, n);
    const prevAoN = avgOfN($session.solves, 1, n);
    if (
      currAoN === undefined ||
      prevAoN === undefined ||
      !Number.isFinite(currAoN) ||
      !Number.isFinite(prevAoN)
    ) {
      return undefined;
    }
    return Math.floor(currAoN / 10) * 10 - Math.floor(prevAoN / 10) * 10;
  };

  const getDiffClass = (diff: number | undefined) => {
    if (diff === undefined || diff === 0) {
      return DIFF_BASE_CLASS;
    } else if (diff > 0) {
      return `${DIFF_BASE_CLASS} font-bold text-diff-red`;
    }
    return `${DIFF_BASE_CLASS} font-bold text-diff-green`;
  };

  const getDiffString = (diff: number | undefined) => {
    if (diff === undefined) {
      return "-";
    } else if (diff === 0) {
      return "0.00";
    } else if (diff > 0) {
      return `+${msToString(diff)}`;
    }
    return `-${msToString(-diff)}`;
  };
</script>

<div class="flex flex-col gap-2 sm:gap-3 w-full sm:w-auto items-center select-none">
  <div class="flex gap-8 sm:gap-6 justify-center items-center">
    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        BPA
      </p>
      <p class={TIME_CLASS}>
        {getBPAString()}
      </p>
    </div>

    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        WPA
      </p>
      <p class={TIME_CLASS}>
        {getWPAString()}
      </p>
    </div>
  </div>

  <div class="grid grid-cols-5 gap-1 w-full max-w-md sm:flex sm:gap-6 sm:w-auto sm:max-w-none justify-center items-center">
    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        Mo3
      </p>
      <p class={TIME_CLASS}>
        {getAoN(3)}
      </p>
      <p class={getDiffClass(getAoNDiff(3))}>
        {getDiffString(getAoNDiff(3))}
      </p>
    </div>

    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        Ao5
      </p>
      <p class={TIME_CLASS}>
        {getAoN(5)}
      </p>
      <p class={getDiffClass(getAoNDiff(5))}>
        {getDiffString(getAoNDiff(5))}
      </p>
    </div>

    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        Ao12
      </p>
      <p class={TIME_CLASS}>
        {getAoN(12)}
      </p>
      <p class={getDiffClass(getAoNDiff(12))}>
        {getDiffString(getAoNDiff(12))}
      </p>
    </div>

    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        Ao50
      </p>
      <p class={TIME_CLASS}>
        {getAoN(50)}
      </p>
      <p class={getDiffClass(getAoNDiff(50))}>
        {getDiffString(getAoNDiff(50))}
      </p>
    </div>

    <div class={COL_CLASS}>
      <p class={HEADING_CLASS}>
        Ao100
      </p>
      <p class={TIME_CLASS}>
        {getAoN(100)}
      </p>
      <p class={getDiffClass(getAoNDiff(100))}>
        {getDiffString(getAoNDiff(100))}
      </p>
    </div>
  </div>
</div>
