<script lang="ts">
  import { sessions, chosenSession, session, selectSession } from "$lib/state";
  import Dropdown from "./general/Dropdown.svelte";
  import MaterialSymbolsKeyboardArrowDownRounded from "~icons/material-symbols/keyboard-arrow-down-rounded";
  import MaterialSymbolsAddRounded from "~icons/material-symbols/add-rounded";
  import MaterialSymbolsCheckRounded from "~icons/material-symbols/check-rounded";

  let {
    onCreateNew,
  }: {
    onCreateNew: () => void,
  } = $props();
</script>

<Dropdown ariaLabel="Select session">
  {#snippet buttonContent(open)}
    <div
      class={`h-9 sm:h-8 flex items-center justify-between gap-1 border border-line rounded-lg min-w-24 max-w-32 sm:max-w-44 pl-2.5 pr-1.5 text-sm sm:text-base transition-colors ${open ? "bg-accent" : "bg-control hover:bg-accent-hover"}`}
    >
      <span class="overflow-hidden text-ellipsis whitespace-nowrap">
        {$session.name}
      </span>
      <MaterialSymbolsKeyboardArrowDownRounded
        class={`shrink-0 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
        style="font-size: 18px"
      />
    </div>
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-surface border border-line rounded-lg shadow-lg overflow-hidden min-w-52 sm:min-w-56 max-w-[calc(100vw-2rem)]">
      <div class="flex flex-col overflow-y-auto max-h-56 divide-y divide-line/20">
        {#each $sessions as s, i}
          <button
            type="button"
            class={`w-full px-2.5 py-2 sm:py-1.5 flex items-center justify-between gap-2 text-left hover:bg-accent-hover active:bg-accent text-sm touch-manipulation ${i === $chosenSession ? "bg-accent font-semibold" : ""}`}
            onclick={(e) => {
              selectSession(i);
              e.currentTarget.blur();
              close();
            }}
          >
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-4 shrink-0 flex items-center justify-center">
                {#if i === $chosenSession}
                  <MaterialSymbolsCheckRounded style="font-size: 16px" />
                {/if}
              </span>
              <span class="truncate">
                {s.name}
              </span>
            </div>
            <span class="shrink-0 text-xs opacity-70 tabular-nums whitespace-nowrap">
              {s.cube} · {s.solves.length}
            </span>
          </button>
        {/each}
      </div>

      <button
        type="button"
        class="w-full px-2.5 py-2 sm:py-1.5 border-t border-line bg-control/60 hover:bg-accent-hover active:bg-accent flex items-center gap-1.5 text-sm font-bold text-left touch-manipulation"
        onclick={(e) => {
          e.currentTarget.blur();
          close();
          onCreateNew();
        }}
      >
        <MaterialSymbolsAddRounded style="font-size: 18px" />
        <span>New Session</span>
      </button>
    </div>
  {/snippet}
</Dropdown>
