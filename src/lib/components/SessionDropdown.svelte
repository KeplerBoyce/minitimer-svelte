<script lang="ts">
  import { sessions, chosenSession, session, selectSession } from "$lib/state";
  import Dropdown from "./general/Dropdown.svelte";
  import MaterialSymbolsKeyboardArrowDownRounded from "~icons/material-symbols/keyboard-arrow-down-rounded";
</script>

<Dropdown
  ariaLabel="Select session"
  buttonClass="h-9 flex items-center justify-between gap-1 min-w-24 max-w-32 sm:max-w-44 pl-2.5 pr-1 text-sm sm:text-base"
>
  {#snippet buttonContent(open)}
    <span class="overflow-hidden text-ellipsis whitespace-nowrap font-bold text-sm">
      {$session.name}
    </span>
    <MaterialSymbolsKeyboardArrowDownRounded
      class={`shrink-0 transition-transform ${open ? "rotate-180" : "rotate-0"}`}
      style="font-size: 18px"
    />
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-surface border border-line rounded-lg shadow-lg overflow-hidden min-w-52 sm:min-w-56 max-w-[calc(100vw-2rem)]">
      <div class="flex flex-col overflow-y-auto max-h-56 divide-y divide-line/20">
        {#each $sessions as s, i}
          <button
            type="button"
            class={`w-full px-2.5 py-2 sm:py-1.5 flex items-center justify-between gap-2 text-left transition-colors duration-150 active:bg-accent text-sm touch-manipulation ${i === $chosenSession ? "bg-accent font-semibold" : "hover:bg-accent-hover"}`}
            onclick={(e) => {
              selectSession(i);
              e.currentTarget.blur();
              close();
            }}
          >
            <span class="truncate">
              {s.name}
            </span>
            <span class="shrink-0 text-xs opacity-70 tabular-nums whitespace-nowrap">
              {s.solves.length} {s.solves.length === 1 ? "solve" : "solves"} · {s.cube}
            </span>
          </button>
        {/each}
      </div>
    </div>
  {/snippet}
</Dropdown>
