<script lang="ts">
  import {
    sessions,
    chosenSession,
    session,
    renameSession,
    setSessionCube,
    clearSessionSolves,
    deleteSession,
  } from "$lib/state";
  import DivideY from "./general/DivideY.svelte";
  import ConfirmBox from "./ConfirmBox.svelte";
  import PuzzleGrid from "./PuzzleGrid.svelte";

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

<div class="mt-3">
  <span class="block font-bold text-xs mb-1.5 opacity-80">
    Puzzle
  </span>
  <PuzzleGrid
    selected={$session.cube}
    onSelect={(cube) => {
      setSessionCube($chosenSession, cube);
    }}
  />
</div>

<DivideY />

{#if confirmAction === "clear"}
  <ConfirmBox
    text={`Clear all solves in session \"${$session.name}\"? This can't be undone.`}
    confirmText="Clear Solves"
    sessionName={$session.name}
    onCancel={() => {
      confirmAction = null;
    }}
    onConfirm={handleConfirmClear}
  />
{:else if confirmAction === "delete"}
  <ConfirmBox
    text={isLastSession
      ? `Reset session \"${$session.name}\" and clear all solves in it? This can't be undone.`
      : `Delete session \"${$session.name}\" and all solves in it? This can't be undone.`}
    confirmText={isLastSession ? "Reset Session" : "Delete Session"}
    sessionName={$session.name}
    onCancel={() => {
      confirmAction = null;
    }}
    onConfirm={handleConfirmDelete}
  />
{:else}
  <div class="flex gap-1.5">
    <button
      type="button"
      disabled={solveCount === 0}
      class="w-full px-2.5 py-1.5 rounded-lg font-bold text-sm flex justify-center items-center gap-2 bg-btn-red disabled:bg-control disabled:opacity-50"
      onclick={() => {
        confirmAction = "clear";
      }}
    >
      Clear All Solves
    </button>

    <button
      type="button"
      class="w-full px-2.5 py-1.5 rounded-lg font-bold text-sm flex justify-center items-center gap-2 bg-btn-red"
      onclick={() => {
        confirmAction = "delete";
      }}
    >
      {isLastSession ? "Reset Session" : "Delete Session"}
    </button>
  </div>
{/if}
