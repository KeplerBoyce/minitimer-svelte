<script lang="ts">
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { createSession, getNextSessionName, session, sessions } from "$lib/state";
  import type { CubeType } from "$lib/types";
  import DivideY from "./general/DivideY.svelte";
  import Button from "./general/Button.svelte";
  import PuzzleGrid from "./PuzzleGrid.svelte";
  import MaterialSymbolsCloseRounded from "~icons/material-symbols/close-rounded";

  let {
    open,
    close,
  }: {
    open: boolean,
    close: () => void,
  } = $props();

  let name = $state("");
  let selectedCube = $state<CubeType>("3x3");
  let nameInputEl: HTMLInputElement | null = $state(null);

  let defaultName = $derived(getNextSessionName($sessions));

  $effect(() => {
    if (open) {
      name = "";
      selectedCube = $session.cube;
      queueMicrotask(() => {
        nameInputEl?.focus();
      });
    }
  });

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    createSession({
      name: name.trim() || defaultName,
      cube: selectedCube,
    });
    close();
  };

  const onWindowKeyDown = (e: KeyboardEvent) => {
    if (open && e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div
    data-no-timer
    data-popover-open=""
    transition:fade={{ duration: 150 }}
    class="fixed left-0 right-0 top-[var(--app-offset-top)] h-[var(--app-height)] z-[70] bg-black/40 overflow-y-auto flex justify-center p-3 sm:p-4"
    onclick={(e) => {
      if (e.target === e.currentTarget) {
        close();
      }
    }}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-session-title"
      transition:fly|global={{ y: 8, duration: 150, easing: cubicOut }}
      class="my-auto w-full max-w-sm bg-surface border border-line rounded-xl shadow-2xl p-4"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <h2 id="new-session-title" class="font-bold text-lg">
          New Session
        </h2>
        <Button
          aria-label="Close new session dialog"
          class="w-7 h-7 flex items-center justify-center"
          onclick={close}
        >
          <MaterialSymbolsCloseRounded style="font-size: 18px" />
        </Button>
      </div>

      <form onsubmit={handleSubmit}>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <label for="new-session-name" class="font-bold text-sm">
              Session Name
            </label>
            <input
              id="new-session-name"
              bind:this={nameInputEl}
              type="text"
              bind:value={name}
              placeholder={defaultName}
              maxlength="40"
              class="border border-line bg-bg rounded-lg px-2.5 py-1.5 text-base sm:text-sm w-full"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="font-bold text-sm">
              Puzzle
            </span>
            <PuzzleGrid
              selected={selectedCube}
              onSelect={(cube) => {
                selectedCube = cube;
              }}
            />
          </div>
        </div>

        <DivideY />

        <div class="flex">
          <Button
            type="submit"
            class="px-3.5 py-1.5 font-bold text-sm"
          >
            Create Session
          </Button>
          <div class="grow"></div>
          <Button
            variant="danger"
            class="px-3 py-1.5 font-bold text-sm"
            onclick={close}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  </div>
{/if}

<svelte:window on:keydown={onWindowKeyDown} />
