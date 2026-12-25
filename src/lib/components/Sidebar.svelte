<script lang="ts">
  import { sessions, chosenSession, session, pbSingles, pbAo5s, popoverIndex } from "$lib/state";
  import ListSolve from "$lib/components/ListSolve.svelte";
  import Popover from "./general/Popover.svelte";
  import SolveOptions from "./SolveOptions.svelte";
  import SessionBlock from "./SessionBlock.svelte";

  let sidebarEl: HTMLDivElement | null = $state(null);

  const deleteSolve = (index: number) => {
    $popoverIndex = undefined;
    $sessions[$chosenSession].solves.splice(index, 1);
    $sessions = $sessions;
  };

  const onWindowClick = (e: MouseEvent) => {
    if ($popoverIndex === undefined) return;
    const target = e.target;
    if (target instanceof Node && sidebarEl?.contains(target)) {
      return;
    }
    if (target instanceof Element && target.closest('[data-solve-modal]')) {
      return;
    }
    $popoverIndex = undefined;
  };
</script>

<div
  bind:this={sidebarEl}
  data-no-timer
  class="w-72 sm:w-80 lg:w-full max-w-[92vw] h-full flex flex-col bg-surface rounded-xl border border-line shadow-xl p-2 pl-4 -translate-x-2.5"
>
  <div class="grow flex flex-col gap-2 min-h-0">
    <SessionBlock />

    <div class="grow flex min-h-0">
      <div class="grow min-w-0 border border-line rounded-lg flex flex-col min-h-0 overflow-hidden">
        <div class="overflow-auto grow">
          <table class="w-full border-separate border-spacing-0 text-right">
            <thead class="sticky top-0 z-10 bg-surface">
              <tr class="text-sm sm:text-base">
                <th class="border-b border-line px-2 py-1 font-bold whitespace-nowrap w-12">
                  #
                </th>
                <th class="border-b border-line px-2 py-1 font-bold whitespace-nowrap">
                  Ao5
                </th>
                <th class="border-b border-line px-2 py-1 pr-3 font-bold whitespace-nowrap">
                  Time
                </th>
              </tr>
            </thead>
            {#if $session.solves.length > 0}
              <tbody class="font-mono tabular-nums text-base">
                {#each $session.solves as _, i}
                  <ListSolve index={i} />
                {/each}
              </tbody>
            {:else}
              <tbody>
                <tr>
                  <td colspan="3" class="text-center italic py-3 text-sm opacity-75">
                    No solves yet!
                  </td>
                </tr>
              </tbody>
            {/if}
          </table>
        </div>
      </div>

      <!-- Desktop floating solve options popover -->
      <div class="hidden lg:block relative">
        {#if $popoverIndex !== undefined && $session.solves[$popoverIndex]}
          {@const selectedIndex = $popoverIndex}
          <Popover open={true} x={-6} y={0}>
            <div
              class="absolute top-0 left-4 min-w-96 bg-surface p-2 pt-1 z-[60] rounded-lg border border-line shadow-lg"
            >
              <SolveOptions
                index={selectedIndex}
                isPbSingle={$pbSingles[selectedIndex]}
                isPbAo5={$pbAo5s[selectedIndex]}
                deleteSolve={() => deleteSolve(selectedIndex)}
              />
            </div>
          </Popover>
        {/if}
      </div>
    </div>
  </div>
</div>

<svelte:window on:click={onWindowClick} />
