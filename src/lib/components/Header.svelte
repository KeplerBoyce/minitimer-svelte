<script lang="ts">
  import { session, sidebarOpen, popoverIndex, timerActive } from "$lib/state";
  import ThemeToggle from "./ThemeToggle.svelte";
  import Button from "./general/Button.svelte";

  const toggleSidebar = () => {
    if ($timerActive) return;
    $sidebarOpen = !$sidebarOpen;
    if (!$sidebarOpen) {
      $popoverIndex = undefined;
    }
  };
</script>

<header
  data-no-timer
  class="relative w-full min-h-12 shrink-0 px-3 flex justify-center items-center border-b border-line shadow-md bg-surface z-20"
>
  <Button
    aria-label={$sidebarOpen ? "Close solves and stats" : "Open solves and stats"}
    aria-expanded={$sidebarOpen}
    active={$sidebarOpen}
    class="lg:hidden absolute left-3 flex items-center gap-1.5 px-2.5 py-1 text-sm font-bold"
    onclick={toggleSidebar}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="w-4 h-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
    <span class="tabular-nums">{$session.solves.length}</span>
  </Button>

  <h1 class="font-bold text-2xl sm:text-3xl select-none">
    MiniTimer
  </h1>

  <div class="absolute right-3 flex items-center">
    <ThemeToggle />
  </div>
</header>
