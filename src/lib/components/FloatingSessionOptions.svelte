<script lang="ts">
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import SessionDropdown from "./SessionDropdown.svelte";
  import Button from "./general/Button.svelte";
  import MaterialSymbolsSettingsOutlineRounded from "~icons/material-symbols/settings-outline-rounded";
  import MaterialSymbolsAddRounded from "~icons/material-symbols/add-rounded";
  import SessionOptions from "./SessionOptions.svelte";
  import NewSessionModal from "./NewSessionModal.svelte";
  import { inputMode, timerActive } from "$lib/state";
  import type { TimerInputMode } from "$lib/types";

  let settingsOpen = $state(false);
  let createModalOpen = $state(false);
  let settingsButtonEl: HTMLButtonElement | null = $state(null);
  let settingsPopoverEl: HTMLDivElement | null = $state(null);

  const openCreateModal = () => {
    settingsOpen = false;
    createModalOpen = true;
  };

  const setInputMode = (mode: TimerInputMode) => {
    if ($timerActive || $inputMode === mode) return;
    $inputMode = mode;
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

<div data-no-timer class="relative flex flex-col gap-0.5 items-center">
  <div class="flex flex-wrap items-center justify-center gap-1.5">
    <SessionDropdown />
    <Button
      aria-label="Create new session"
      title="Create new session"
      class="h-9 pl-1 pr-2.5 flex items-center gap-0.5 font-bold text-sm whitespace-nowrap"
      onclick={openCreateModal}
    >
      <MaterialSymbolsAddRounded style="font-size: 18px" />
      <span>New</span>
    </Button>

    <Button
      bind:el={settingsButtonEl}
      aria-label="Session settings"
      title="Session settings"
      aria-expanded={settingsOpen}
      active={settingsOpen}
      class="w-9 h-9 flex justify-center items-center"
      onclick={() => {
        settingsOpen = !settingsOpen;
      }}
    >
      <MaterialSymbolsSettingsOutlineRounded
        class={`transition-transform ${settingsOpen ? "rotate-60" : "rotate-0"}`}
        style="font-size: 20px"
      />
    </Button>

    <div
      role="group"
      aria-label="Timer input mode"
      class="ml-2 h-7 inline-flex items-center rounded-lg border border-line bg-control overflow-hidden divide-x divide-line"
    >
      <button
        type="button"
        aria-label="Spacebar timer mode"
        aria-pressed={$inputMode === "timer"}
        title="Spacebar timer"
        class={`px-2 h-full text-sm font-bold flex justify-center items-center transition-colors duration-150 touch-manipulation ${
          $inputMode === "timer"
            ? "bg-accent"
            : "hover:bg-accent-hover active:bg-accent"
        }`}
        onclick={(e) => {
          setInputMode("timer");
          e.currentTarget.blur();
        }}
      >
        Timer
      </button>
      <button
        type="button"
        aria-label="Typing input mode"
        aria-pressed={$inputMode === "typing"}
        title="Type times (Stackmat)"
        class={`px-2 h-full text-sm font-bold flex justify-center items-center transition-colors duration-150 touch-manipulation ${
          $inputMode === "typing"
            ? "bg-accent"
            : "hover:bg-accent-hover active:bg-accent"
        }`}
        onclick={(e) => {
          setInputMode("typing");
          e.currentTarget.blur();
        }}
      >
        Typing
      </button>
    </div>
  </div>

  <div class="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 z-50 w-80 max-w-[calc(100vw-2rem)] pointer-events-none">
    {#if settingsOpen}
      <div
        bind:this={settingsPopoverEl}
        data-popover-open=""
        transition:fly={{ y: -6, duration: 150, easing: cubicOut }}
        class="pointer-events-auto max-h-[calc(var(--app-height)-10rem)] overflow-y-auto bg-surface border border-line rounded-xl p-3 shadow-xl"
      >
        <SessionOptions
          close={() => {
            settingsOpen = false;
          }}
        />
      </div>
    {/if}
  </div>
</div>

<NewSessionModal
  open={createModalOpen}
  close={() => {
    createModalOpen = false;
  }}
/>

<svelte:window on:click={onWindowClick} on:keydown={onWindowKeyDown} />
