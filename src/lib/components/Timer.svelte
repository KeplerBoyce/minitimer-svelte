<script lang="ts">
  import { scramble, sessions, chosenSession, session, timerOption, sidebarOpen, popoverIndex, timerActive } from "$lib/state";
  import { CUBE_TYPE_MAP, SG } from "$lib/consts";

  let {
    touchArea = null,
  }: {
    touchArea?: HTMLElement | null,
  } = $props();

  let running = $state(false); // True while timer is running
  let holding = $state(false); // True when spacebar or touch is held
  let ready = $state(false); // True when held long enough to begin timer
  let stopped = $state(false); // True when held to stop the timer

  let startTime = $state(0); // Start time (unix timestamp)
  let currTime = $state(0); // Current time (unix timestamp)
  let stopTime = $state(0); // Stop time (unix timestamp)

  let stopOverlayEl: HTMLDivElement | null = $state(null);
  let touchStartPos: { x: number; y: number } | null = null;
  let touchHolding = false;

  const MOVE_CANCEL_PX = 15;

  const genScramble = () => {
    $scramble = SG.setType(CUBE_TYPE_MAP[$session.cube]).get(1)[0].scramble_string;
  };

  const isInteractiveTarget = (target: EventTarget | null): boolean => {
    if (!(target instanceof Element)) return false;
    return Boolean(
      target.closest('button, input, textarea, select, a, label, [contenteditable="true"], [data-no-timer]')
    );
  };

  const isOverlayOpen = (): boolean => {
    if ($sidebarOpen || $popoverIndex !== undefined) return true;
    if (typeof document !== "undefined" && document.querySelector('[data-popover-open]')) {
      return true;
    }
    return false;
  };

  const stopTimer = () => {
    running = false;
    stopped = true;
    holding = true;
    ready = false;
    // Reset selected timer option to "none"
    $timerOption = 0;
    // Add solve to session
    stopTime = Date.now();
    $sessions[$chosenSession].solves = [{
      scramble: $scramble,
      time: stopTime - startTime,
      timeMod: "None",
      timestamp: new Date(stopTime),
    }, ...$sessions[$chosenSession].solves];
    genScramble();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      return;
    }
    if (holding || stopped) {
      if (e.key === ' ') e.preventDefault();
      return;
    }
    if (running) {
      e.preventDefault();
      stopTimer();
      return;
    }
    if (e.key === ' ') {
      if (isOverlayOpen()) return;
      e.preventDefault();
      holding = true;
    }
  };

  const onKeyUp = (e: KeyboardEvent) => {
    if (stopped) {
      stopped = false;
      holding = false;
      return;
    }
    if (e.key === ' ') {
      holding = false;
    }
  };

  const onTouchStartArea = (e: TouchEvent) => {
    if (running) {
      e.preventDefault();
      stopTimer();
      return;
    }
    if (stopped) {
      e.preventDefault();
      return;
    }
    if (holding) {
      // Allow multi-finger (e.g. two-thumb) hold without resetting
      if (touchHolding) e.preventDefault();
      return;
    }
    if (isOverlayOpen() || isInteractiveTarget(e.target)) {
      return;
    }
    // Prevent text selection, callout menu, and accidental double-tap zoom
    e.preventDefault();
    const touch = e.touches[0];
    touchStartPos = touch ? { x: touch.clientX, y: touch.clientY } : null;
    touchHolding = true;
    holding = true;
  };

  const onTouchMoveWindow = (e: TouchEvent) => {
    if (!touchHolding || !holding || ready || stopped || !touchStartPos) {
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartPos.x;
    const dy = touch.clientY - touchStartPos.y;
    if (Math.hypot(dx, dy) > MOVE_CANCEL_PX) {
      holding = false;
      ready = false;
      touchHolding = false;
      touchStartPos = null;
    }
  };

  const onTouchEndWindow = (e: TouchEvent) => {
    // Wait until all fingers are lifted (supports two-thumb starts and clean stops)
    if (e.touches.length > 0) return;

    touchStartPos = null;
    if (stopped) {
      stopped = false;
      holding = false;
      ready = false;
      touchHolding = false;
      return;
    }
    if (touchHolding) {
      touchHolding = false;
      holding = false;
    }
  };

  const onTouchCancelWindow = () => {
    touchStartPos = null;
    touchHolding = false;
    if (stopped) {
      stopped = false;
    }
    holding = false;
    ready = false;
  };

  const onStopOverlayTouchStart = (e: TouchEvent) => {
    e.preventDefault();
    if (running) {
      stopTimer();
    }
  };

  // Attach non-passive touchstart on the timer touch area so preventDefault works reliably on iOS/Android
  $effect(() => {
    const el = touchArea;
    if (!el) return;
    el.addEventListener("touchstart", onTouchStartArea, { passive: false });
    return () => {
      el.removeEventListener("touchstart", onTouchStartArea);
    };
  });

  // Attach non-passive touchstart on the full-screen stop overlay while running or waiting for finger lift
  $effect(() => {
    const el = stopOverlayEl;
    if (!el) return;
    el.addEventListener("touchstart", onStopOverlayTouchStart, { passive: false });
    return () => {
      el.removeEventListener("touchstart", onStopOverlayTouchStart);
    };
  });

  // Sync timerActive store
  $effect(() => {
    $timerActive = running || holding;
  });

  // Set timer as ready when held long enough
  $effect(() => {
    if (holding && !stopped) {
      const id = window.setTimeout(() => {
        ready = true;
      }, 350);
      return () => {
        window.clearTimeout(id);
      };
    }
  });

  // Make timer begin running when released after ready
  $effect(() => {
    if (ready && !holding) {
      running = true;
      ready = false;
    }
  });

  // Begin timer and set interval to update
  $effect(() => {
    if (running) {
      startTime = Date.now();
      currTime = startTime;
      const intervalId = window.setInterval(() => {
        currTime = Date.now();
      }, 33);
      return () => {
        window.clearInterval(intervalId);
      };
    }
  });

  // Keep mobile screen awake while timer is running
  $effect(() => {
    if (!running) return;
    let active = true;
    let sentinel: WakeLockSentinel | null = null;
    if (typeof navigator !== "undefined" && "wakeLock" in navigator) {
      navigator.wakeLock.request("screen").then((s) => {
        if (active) {
          sentinel = s;
        } else {
          s.release().catch(() => {});
        }
      }).catch(() => {});
    }
    return () => {
      active = false;
      sentinel?.release().catch(() => {});
    };
  });
</script>

<p
  class={`text-6xl sm:text-7xl font-mono tabular-nums select-none transition-colors ${holding && !stopped ? (ready ? "text-green-500" : "text-red-500") : ""}`}
>
  {(((running ? currTime : stopTime) - startTime) / 1000).toFixed(2)}
</p>

{#if running || stopped}
  <div
    bind:this={stopOverlayEl}
    class="fixed inset-0 z-[100] touch-none select-none"
    aria-hidden="true"
  ></div>
{/if}

<svelte:window
  on:keydown={onKeyDown}
  on:keyup={onKeyUp}
  on:touchmove={onTouchMoveWindow}
  on:touchend={onTouchEndWindow}
  on:touchcancel={onTouchCancelWindow}
/>
