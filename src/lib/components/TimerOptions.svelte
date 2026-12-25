<script lang="ts">
  import Button from "./general/Button.svelte";
  import { sessions, chosenSession, session, timerOption, timerActive, deleteLastSolve } from "$lib/state";
  import type { TimeMod } from "$lib/types";

  let hasSolves = $derived($session.solves.length > 0);
  let lastMod = $derived<TimeMod>(hasSolves ? $session.solves[0].timeMod : "None");

  const togglePenalty = (penalty: "+2" | "DNF") => {
    if ($timerActive || !hasSolves) return;
    const nextMod: TimeMod = lastMod === penalty ? "None" : penalty;
    $timerOption = nextMod === "+2" ? 1 : nextMod === "DNF" ? 2 : 0;
    $sessions[$chosenSession].solves[0].timeMod = nextMod;
    $sessions = $sessions;
  };
</script>

<div data-no-timer class="flex items-center gap-2">
  <Button
    aria-pressed={hasSolves && lastMod === "+2"}
    active={hasSolves && lastMod === "+2"}
    disabled={!hasSolves}
    class="px-3.5 py-1.5 sm:px-2 sm:py-1 text-sm sm:text-base"
    onclick={() => togglePenalty("+2")}
    onkeydown={(e) => {
      if (e.key === " ") e.preventDefault();
    }}
  >
    +2
  </Button>

  <Button
    aria-pressed={hasSolves && lastMod === "DNF"}
    active={hasSolves && lastMod === "DNF"}
    disabled={!hasSolves}
    class="px-3.5 py-1.5 sm:px-2 sm:py-1 text-sm sm:text-base"
    onclick={() => togglePenalty("DNF")}
    onkeydown={(e) => {
      if (e.key === " ") e.preventDefault();
    }}
  >
    DNF
  </Button>

  <Button
    variant="danger"
    aria-label="Delete previous solve"
    title="Delete previous solve"
    disabled={!hasSolves}
    class="px-3 py-1.5 sm:px-2 sm:py-1 text-sm sm:text-base flex items-center gap-1"
    onclick={() => {
      if ($timerActive) return;
      deleteLastSolve();
    }}
    onkeydown={(e) => {
      if (e.key === " ") e.preventDefault();
    }}
  >
    Delete Last
  </Button>
</div>
