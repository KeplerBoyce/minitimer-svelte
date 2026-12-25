<script lang="ts">
  import SessionDropdown from "./SessionDropdown.svelte";
  import PuzzleDropdown from "./PuzzleDropdown.svelte";
  import MaterialSymbolsSettingsOutlineRounded from "~icons/material-symbols/settings-outline-rounded";
  import Popover from "./general/Popover.svelte";
  import SessionOptions from "./SessionOptions.svelte";

  let settingsOpen = $state(false);
  let settingsEl: HTMLDivElement | null = $state(null);

  const onWindowClick = (e: MouseEvent) => {
    if (!settingsOpen) return;
    if (e.target instanceof Node && settingsEl?.contains(e.target)) {
      return;
    }
    settingsOpen = false;
  };
</script>

<div data-no-timer class="flex gap-2 sm:gap-3 items-end justify-center">
  <div class="flex flex-col">
    <h3 class="font-bold text-xs sm:text-sm">
      Session
    </h3>
    <SessionDropdown />
  </div>

  <div class="flex flex-col">
    <h3 class="font-bold text-xs sm:text-sm">
      Puzzle
    </h3>
    <PuzzleDropdown />
  </div>

  <div
    bind:this={settingsEl}
    data-popover-open={settingsOpen ? "" : undefined}
    class="flex flex-col"
  >
    <button
      type="button"
      aria-label="Session settings"
      aria-expanded={settingsOpen}
      class="w-9 h-9 sm:w-8 sm:h-8 flex justify-center items-center touch-manipulation"
      onclick={(e) => {
        settingsOpen = !settingsOpen;
        e.currentTarget.blur();
      }}
    >
      <MaterialSymbolsSettingsOutlineRounded
        class={`transition ${settingsOpen ? "rotate-60" : "rotate-0"}`}
        style="font-size: 28px"
      />
    </button>
    <Popover open={settingsOpen}>
      <div
        class="absolute top-1 right-0 lg:left-0 lg:right-auto z-50 w-64 max-w-[calc(100vw-2rem)] bg-surface border border-line rounded-lg p-3 sm:p-2 shadow-lg"
      >
        <SessionOptions
          close={() => {
            settingsOpen = false;
          }}
        />
      </div>
    </Popover>
  </div>
</div>

<svelte:window on:click={onWindowClick} />
