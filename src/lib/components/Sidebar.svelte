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
  class="w-min max-w-[92vw] h-full flex flex-col bg-surface rounded-xl border border-line shadow-xl p-2 pl-4 -translate-x-2.5"
>
  <div class="grow flex flex-col gap-2 min-h-0">
    <SessionBlock />

    <div class="grow flex min-h-0">
      <div class="grow border border-line rounded-lg flex flex-col min-h-0 overflow-hidden">
        <div class="flex font-bold text-right border-b border-line pr-2 shrink-0">
          <h3 class="min-w-10 mr-1">
            #
          </h3>
          <h3 class="min-w-20 mr-4">
            Ao5
          </h3>
          <h3 class="min-w-20">
            Time
          </h3>
        </div>

        <div class="overflow-y-auto grow">
          {#if $session.solves.length > 0}
            {#each $session.solves as _, i}
              <ListSolve index={i} />
            {/each}
          {:else}
            <p class="text-center italic">
              No solves yet!
            </p>
          {/if}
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
