<script lang="ts">
  import {
    sessions,
    chosenSession,
    session,
    renameSession,
    clearSessionSolves,
    deleteSession,
  } from "$lib/state";
  import DivideY from "./general/DivideY.svelte";
  import MaterialSymbolsDeleteSweepOutlineRounded from "~icons/material-symbols/delete-sweep-outline-rounded";
  import MaterialSymbolsDeleteOutlineRounded from "~icons/material-symbols/delete-outline-rounded";

  let {
    close, // Callback for closing session options popover
  }: {
    close: () => void,
  } = $props();

  let inputValue = $state($session.name === "[no name]" ? "" : $session.name);
  let inputEl: HTMLInputElement | null = $state(null);
  let confirmAction = $state<"clear" | "delete" | null>(null);

  let solveCount = $derived($session.solves.length);
  let isLastSession = $derived($sessions.length <= 1);

  $effect(() => {
    const currentName = $session.name;
    if (document.activeElement !== inputEl) {
      inputValue = currentName === "[no name]" ? "" : currentName;
    }
  });

  $effect(() => {
    // Reset confirmation state if active session changes
    $chosenSession;
    confirmAction = null;
  });

  const handleRenameInput = () => {
    if (inputValue.trim() !== "") {
      renameSession($chosenSession, inputValue);
    }
  };

  const handleRenameBlur = () => {
    renameSession($chosenSession, inputValue);
    const trimmed = inputValue.trim();
    inputValue = trimmed === "[no name]" ? "" : trimmed;
  };

  const handleConfirmClear = () => {
    clearSessionSolves($chosenSession);
    confirmAction = null;
    close();
  };

  const handleConfirmDelete = () => {
    deleteSession($chosenSession);
    confirmAction = null;
    close();
  };
</script>

<div class="flex items-center justify-between gap-2 mb-2">
  <h2 class="font-bold text-sm">
    Session Settings
  </h2>
  <span class="text-xs opacity-70 tabular-nums whitespace-nowrap">
    {$session.cube} · {solveCount} {solveCount === 1 ? "solve" : "solves"}
  </span>
</div>

<label for="session-rename-input" class="block font-bold text-xs mb-1 opacity-80">
  Session Name
</label>
<input
  id="session-rename-input"
  bind:this={inputEl}
  type="text"
  bind:value={inputValue}
  oninput={handleRenameInput}
  onblur={handleRenameBlur}
  onkeydown={(e) => {
    if (e.key === "Enter") {
      handleRenameBlur();
      e.currentTarget.blur();
      close();
    }
  }}
  placeholder="[no name]"
  maxlength="40"
  class="border border-line bg-bg rounded-lg px-2.5 py-1.5 sm:py-1 text-base sm:text-sm w-full"
/>

<DivideY />

{#if confirmAction === "clear"}
  <div class="rounded-lg border border-btn-red bg-btn-red/10 p-2.5 flex flex-col gap-2">
    <p class="text-xs sm:text-sm leading-snug">
      Clear all <strong>{solveCount}</strong> {solveCount === 1 ? "solve" : "solves"} in <strong>{$session.name}</strong>? This can't be undone.
    </p>
    <div class="flex justify-end gap-1.5">
      <button
        type="button"
        class="px-2.5 py-1 rounded-lg border border-line bg-control hover:bg-accent-hover text-xs sm:text-sm font-bold touch-manipulation"
        onclick={() => {
          confirmAction = null;
        }}
      >
        Cancel
      </button>
      <button
        type="button"
        class="px-2.5 py-1 rounded-lg bg-btn-red text-white text-xs sm:text-sm font-bold hover:opacity-90 touch-manipulation"
        onclick={handleConfirmClear}
      >
        Clear Solves
      </button>
    </div>
  </div>
{:else if confirmAction === "delete"}
  <div class="rounded-lg border border-btn-red bg-btn-red/10 p-2.5 flex flex-col gap-2">
    <p class="text-xs sm:text-sm leading-snug">
      {#if isLastSession}
        Reset <strong>{$session.name}</strong>? This clears all solves and resets its name and puzzle to 3x3.
      {:else}
        Delete <strong>{$session.name}</strong>{#if solveCount > 0} and its <strong>{solveCount}</strong> {solveCount === 1 ? "solve" : "solves"}{/if}? This can't be undone.
      {/if}
    </p>
    <div class="flex justify-end gap-1.5">
      <button
        type="button"
        class="px-2.5 py-1 rounded-lg border border-line bg-control hover:bg-accent-hover text-xs sm:text-sm font-bold touch-manipulation"
        onclick={() => {
          confirmAction = null;
        }}
      >
        Cancel
      </button>
      <button
        type="button"
        class="px-2.5 py-1 rounded-lg bg-btn-red text-white text-xs sm:text-sm font-bold hover:opacity-90 touch-manipulation"
        onclick={handleConfirmDelete}
      >
        {isLastSession ? "Reset Session" : "Delete Session"}
      </button>
    </div>
  </div>
{:else}
  <div class="flex flex-col gap-1.5">
    <button
      type="button"
      disabled={solveCount === 0}
      class="w-full px-2.5 py-1.5 rounded-lg border border-btn-red/60 text-diff-red font-bold text-sm flex items-center justify-between gap-2 transition-colors hover:bg-btn-red hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-diff-red disabled:cursor-not-allowed touch-manipulation"
      onclick={() => {
        confirmAction = "clear";
      }}
    >
      <span class="flex items-center gap-1.5">
        <MaterialSymbolsDeleteSweepOutlineRounded style="font-size: 18px" />
        <span>Clear All Solves</span>
      </span>
      <span class="text-xs opacity-80 tabular-nums">{solveCount}</span>
    </button>

    <button
      type="button"
      class="w-full px-2.5 py-1.5 rounded-lg border border-btn-red/60 text-diff-red font-bold text-sm flex items-center gap-1.5 transition-colors hover:bg-btn-red hover:text-white touch-manipulation"
      onclick={() => {
        confirmAction = "delete";
      }}
    >
      <MaterialSymbolsDeleteOutlineRounded style="font-size: 18px" />
      <span>{isLastSession ? "Reset Session" : "Delete Session"}</span>
    </button>
  </div>
{/if}
