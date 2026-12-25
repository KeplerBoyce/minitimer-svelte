<script lang="ts">
  import { chosenSession, session, setSessionCube } from "$lib/state";
  import { CUBE_TYPES } from "$lib/consts";
  import Dropdown from "./general/Dropdown.svelte";
  import MaterialSymbolsKeyboardArrowDownRounded from "~icons/material-symbols/keyboard-arrow-down-rounded";
  import MaterialSymbolsCheckRounded from "~icons/material-symbols/check-rounded";
</script>

<Dropdown ariaLabel="Select puzzle">
  {#snippet buttonContent(open)}
    <div
      class={`h-9 sm:h-8 flex items-center justify-between gap-1 border border-line rounded-lg min-w-16 pl-2.5 pr-1.5 whitespace-nowrap text-sm sm:text-base transition-colors ${open ? "bg-accent" : "bg-control hover:bg-accent-hover"}`}
    >
      <span>{$session.cube}</span>
      <MaterialSymbolsKeyboardArrowDownRounded
        class={`shrink-0 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        style="font-size: 18px"
      />
    </div>
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-surface border border-line rounded-lg shadow-lg overflow-y-auto max-h-60 min-w-32 divide-y divide-line/20">
      {#each CUBE_TYPES as cubeType}
        <button
          type="button"
          class={`px-2.5 py-2 sm:py-1.5 flex items-center justify-between gap-2 text-left hover:bg-accent-hover active:bg-accent whitespace-nowrap text-sm touch-manipulation ${cubeType === $session.cube ? "bg-accent font-semibold" : ""}`}
          onclick={(e) => {
            setSessionCube($chosenSession, cubeType);
            e.currentTarget.blur();
            close();
          }}
        >
          <span>{cubeType}</span>
          {#if cubeType === $session.cube}
            <MaterialSymbolsCheckRounded style="font-size: 16px" />
          {/if}
        </button>
      {/each}
    </div>
  {/snippet}
</Dropdown>
