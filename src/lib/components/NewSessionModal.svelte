<script lang="ts">
  import { CUBE_TYPES } from "$lib/consts";
  import { createSession, getNextSessionName, session, sessions } from "$lib/state";
  import type { CubeType } from "$lib/types";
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
    class="fixed inset-0 z-[70] bg-black/40 flex items-center justify-center p-4"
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
      class="w-full max-w-sm bg-surface border border-line rounded-xl shadow-2xl p-4"
    >
      <div class="flex items-center justify-between gap-2 mb-3">
        <h2 id="new-session-title" class="font-bold text-lg">
          New Session
        </h2>
        <button
          type="button"
          aria-label="Close new session dialog"
          class="w-7 h-7 flex items-center justify-center rounded-lg border border-line bg-control hover:bg-accent-hover active:bg-accent touch-manipulation"
          onclick={close}
        >
          <MaterialSymbolsCloseRounded style="font-size: 18px" />
        </button>
      </div>

      <form onsubmit={handleSubmit} class="flex flex-col gap-3">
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
          <p class="text-xs opacity-70">
            Leave blank to name it "{defaultName}".
          </p>
        </div>

        <div class="flex flex-col gap-1.5">
          <span class="font-bold text-sm">
            Puzzle
          </span>
          <div class="grid grid-cols-3 sm:grid-cols-4 gap-1.5" role="radiogroup" aria-label="Puzzle type">
            {#each CUBE_TYPES as cubeType}
              <button
                type="button"
                role="radio"
                aria-checked={selectedCube === cubeType}
                class={`px-2 py-1.5 rounded-lg border border-line text-sm transition-colors touch-manipulation ${
                  selectedCube === cubeType
                    ? "bg-accent font-bold"
                    : "bg-control hover:bg-accent-hover"
                }`}
                onclick={() => {
                  selectedCube = cubeType;
                }}
              >
                {cubeType}
              </button>
            {/each}
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-1">
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg border border-line bg-control hover:bg-accent-hover active:bg-accent font-bold text-sm touch-manipulation"
            onclick={close}
          >
            Cancel
          </button>
          <button
            type="submit"
            class="px-3.5 py-1.5 rounded-lg bg-btn-blue text-white font-bold text-sm hover:opacity-90 active:opacity-80 touch-manipulation"
          >
            Create Session
          </button>
        </div>
      </form>
    </div>
  </div>
{/if}

<svelte:window on:keydown={onWindowKeyDown} />
