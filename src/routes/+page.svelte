<script lang="ts">
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import AverageInfo from "$lib/components/AverageInfo.svelte";
  import FloatingSessionOptions from "$lib/components/FloatingSessionOptions.svelte";
  import Scramble from "$lib/components/Scramble.svelte";
  import Sidebar from "$lib/components/Sidebar.svelte";
  import SolveOptions from "$lib/components/SolveOptions.svelte";
  import Timer from "$lib/components/Timer.svelte";
  import ManualTimerInput from "$lib/components/ManualTimerInput.svelte";
  import TimerOptions from "$lib/components/TimerOptions.svelte";
  import { sessions, chosenSession, session, pbSingles, pbAo5s, popoverIndex, sidebarOpen, inputMode } from "$lib/state";

  let timerAreaEl: HTMLDivElement | null = $state(null);

  const deleteSolve = (index: number) => {
    $popoverIndex = undefined;
    $sessions[$chosenSession].solves.splice(index, 1);
    $sessions = $sessions;
  };
</script>

<div class="relative w-full h-full flex overflow-hidden lg:p-4 lg:pl-0">
  <!-- Mobile backdrop for sidebar overlay (positioned below Header so toggle button stays in place) -->
  {#if $sidebarOpen}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
      transition:fade={{ duration: 150 }}
      class="lg:hidden absolute inset-0 z-30 bg-black/40 cursor-default"
      onclick={() => {
        $sidebarOpen = false;
        $popoverIndex = undefined;
      }}
    ></div>
  {/if}

  <!-- Sidebar: animated overlay below Header on <lg, docked column on lg+ -->
  <div
    class={`absolute inset-y-0 left-0 z-40 py-3 transition-[opacity,translate,visibility] duration-150 ease-out ${
      $sidebarOpen
        ? "opacity-100 translate-x-0 pointer-events-auto visible"
        : "opacity-0 -translate-x-4 pointer-events-none invisible"
    } lg:static lg:z-auto lg:w-80 lg:h-full lg:shrink-0 lg:py-0 lg:opacity-100 lg:translate-none lg:pointer-events-auto lg:visible lg:transition-none`}
  >
    <Sidebar />
  </div>

  <!-- Main timer workspace -->
  <div
    bind:this={timerAreaEl}
    class={`grow min-w-0 w-full lg:min-w-[680px] h-full flex flex-col justify-between items-center px-3 py-2 sm:p-4 lg:p-0 ${$inputMode === "timer" ? "overflow-hidden timer-touch-area" : "overflow-y-auto"}`}
  >
    <div class="shrink-0 w-full flex flex-col gap-2 sm:gap-3 lg:gap-4 items-center">
      <Scramble />
      <FloatingSessionOptions />
    </div>

    <div class="grow shrink-0 w-full flex flex-col justify-center items-center gap-3 sm:gap-4 py-2 min-h-0">
      {#if $inputMode === "typing"}
        <ManualTimerInput />
      {:else}
        <Timer touchArea={timerAreaEl} />
      {/if}
      <div class="hidden lg:block">
        <TimerOptions />
      </div>
    </div>

    <div class="shrink-0 w-full flex flex-col items-center gap-3 pb-1 sm:pb-0">
      <AverageInfo />
      <div class="lg:hidden">
        <TimerOptions />
      </div>
    </div>
  </div>

  <!-- Desktop right balance spacer -->
  <div class="hidden lg:block w-80 h-full shrink"></div>
</div>

<!-- Mobile/tablet centered modal for solve details (rendered outside transformed drawer) -->
{#if $popoverIndex !== undefined && $session.solves[$popoverIndex]}
  {@const selectedIndex = $popoverIndex}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div
    data-solve-modal
    data-no-timer
    transition:fade={{ duration: 150 }}
    class="lg:hidden fixed left-0 right-0 top-[var(--app-offset-top)] h-[var(--app-height)] z-[70] bg-black/40 overflow-y-auto flex justify-center p-4"
    onclick={(e) => {
      if (e.target === e.currentTarget) {
        $popoverIndex = undefined;
      }
    }}
  >
    <div
      transition:fly|global={{ y: 8, duration: 150, easing: cubicOut }}
      class="my-auto w-full max-w-md max-h-full overflow-y-auto bg-surface p-3 rounded-xl border border-line shadow-2xl"
    >
      <SolveOptions
        index={selectedIndex}
        isPbSingle={$pbSingles[selectedIndex]}
        isPbAo5={$pbAo5s[selectedIndex]}
        deleteSolve={() => deleteSolve(selectedIndex)}
        close={() => {
          $popoverIndex = undefined;
        }}
      />
    </div>
  </div>
{/if}
