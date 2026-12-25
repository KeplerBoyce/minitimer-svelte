<script lang="ts">
  import SessionDropdown from "./SessionDropdown.svelte";
  import MaterialSymbolsSettingsOutlineRounded from "~icons/material-symbols/settings-outline-rounded";
  import MaterialSymbolsAddRounded from "~icons/material-symbols/add-rounded";
  import SessionOptions from "./SessionOptions.svelte";
  import NewSessionModal from "./NewSessionModal.svelte";

  let settingsOpen = $state(false);
  let createModalOpen = $state(false);
  let settingsButtonEl: HTMLButtonElement | null = $state(null);
  let settingsPopoverEl: HTMLDivElement | null = $state(null);

  const openCreateModal = () => {
    settingsOpen = false;
    createModalOpen = true;
  };

  const onWindowClick = (e: MouseEvent) => {
    if (!settingsOpen) return;
    const path = e.composedPath();
    const isInside = (el: HTMLElement | null) =>
      Boolean(el && (path.includes(el) || (e.target instanceof Node && el.contains(e.target))));
    if (isInside(settingsButtonEl) || isInside(settingsPopoverEl)) {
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

<div data-no-timer class="relative flex flex-col gap-0.5 items-start">
  <div class="flex items-center gap-1.5">
    <SessionDropdown />
    <button
      type="button"
      aria-label="Create new session"
      title="Create new session"
      class="h-9 sm:h-8 px-2.5 flex items-center gap-0.5 rounded-lg border border-line bg-control hover:bg-accent-hover active:bg-accent font-bold text-sm whitespace-nowrap touch-manipulation"
      onclick={(e) => {
        openCreateModal();
        e.currentTarget.blur();
      }}
    >
      <MaterialSymbolsAddRounded style="font-size: 18px" />
      <span>New</span>
    </button>

    <button
      bind:this={settingsButtonEl}
      type="button"
      aria-label="Session settings"
      title="Session settings"
      aria-expanded={settingsOpen}
      class={`w-9 h-9 sm:w-8 sm:h-8 flex justify-center items-center rounded-lg border border-line touch-manipulation ${settingsOpen ? "bg-accent" : "bg-control hover:bg-accent-hover"}`}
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
  </div>

  {#if settingsOpen}
    <div
      bind:this={settingsPopoverEl}
      data-popover-open=""
      class="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 z-50 w-80 max-w-[calc(100vw-2rem)] bg-surface border border-line rounded-xl p-3 shadow-xl"
    >
      <SessionOptions
        close={() => {
          settingsOpen = false;
        }}
      />
    </div>
  {/if}
</div>

<NewSessionModal
  open={createModalOpen}
  close={() => {
    createModalOpen = false;
  }}
/>

<svelte:window on:click={onWindowClick} on:keydown={onWindowKeyDown} />
