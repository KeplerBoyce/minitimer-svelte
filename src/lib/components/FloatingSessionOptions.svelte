<script lang="ts">
  import SessionDropdown from "./SessionDropdown.svelte";
  import PuzzleDropdown from "./PuzzleDropdown.svelte";
  import MaterialSymbolsSettingsOutlineRounded from "~icons/material-symbols/settings-outline-rounded";
  import MaterialSymbolsAddRounded from "~icons/material-symbols/add-rounded";
  import Popover from "./general/Popover.svelte";
  import SessionOptions from "./SessionOptions.svelte";
  import NewSessionModal from "./NewSessionModal.svelte";

  let settingsOpen = $state(false);
  let createModalOpen = $state(false);
  let settingsEl: HTMLDivElement | null = $state(null);

  const openCreateModal = () => {
    settingsOpen = false;
    createModalOpen = true;
  };

  const onWindowClick = (e: MouseEvent) => {
    if (!settingsOpen) return;
    if (settingsEl && (e.composedPath().includes(settingsEl) || (e.target instanceof Node && settingsEl.contains(e.target)))) {
      return;
    }
    settingsOpen = false;
  };

  const onWindowKeyDown = (e: KeyboardEvent) => {
    if (settingsOpen && e.key === "Escape") {
      settingsOpen = false;
    }
  };
</script>

<div data-no-timer class="flex flex-wrap gap-2 sm:gap-3 items-end justify-center">
  <div class="flex flex-col gap-0.5">
    <h3 class="font-bold text-xs sm:text-sm">
      Session
    </h3>
    <div class="flex items-center gap-1.5">
      <SessionDropdown onCreateNew={openCreateModal} />
      <button
        type="button"
        aria-label="Create new session"
        title="Create new session"
        class="h-9 sm:h-8 px-2.5 flex items-center gap-0.5 rounded-lg border border-line bg-control hover:bg-accent-hover active:bg-accent font-bold text-sm whitespace-nowrap transition-colors touch-manipulation"
        onclick={(e) => {
          openCreateModal();
          e.currentTarget.blur();
        }}
      >
        <MaterialSymbolsAddRounded style="font-size: 18px" />
        <span>New</span>
      </button>
    </div>
  </div>

  <div class="flex flex-col gap-0.5">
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
      title="Session settings"
      aria-expanded={settingsOpen}
      class={`w-9 h-9 sm:w-8 sm:h-8 flex justify-center items-center rounded-lg border border-line transition-colors touch-manipulation ${settingsOpen ? "bg-accent" : "bg-control hover:bg-accent-hover"}`}
      onclick={(e) => {
        settingsOpen = !settingsOpen;
        e.currentTarget.blur();
      }}
    >
      <MaterialSymbolsSettingsOutlineRounded
        class={`transition-transform ${settingsOpen ? "rotate-60" : "rotate-0"}`}
        style="font-size: 20px"
      />
    </button>
    <Popover open={settingsOpen}>
      <div
        class="absolute top-1.5 right-0 lg:left-0 lg:right-auto z-50 w-72 max-w-[calc(100vw-2rem)] bg-surface border border-line rounded-xl p-3 shadow-xl"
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

<NewSessionModal
  open={createModalOpen}
  close={() => {
    createModalOpen = false;
  }}
/>

<svelte:window on:click={onWindowClick} on:keydown={onWindowKeyDown} />
