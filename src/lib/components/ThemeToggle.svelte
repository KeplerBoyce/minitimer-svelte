<script lang="ts">
  import { theme, toggleTheme, timerActive } from "$lib/state";
</script>

<label class="flex flex-col sm:flex-row items-center sm:gap-2 cursor-pointer select-none">
  <span class="text-xs sm:text-sm font-bold whitespace-nowrap">
    Dark Mode
  </span>
  <button
    class={`relative inline-flex items-center w-10 h-5 sm:w-11 sm:h-6 rounded-full p-0.5 transition-colors duration-200 hover:cursor-pointer ${$theme === "dark" ? "bg-indigo-500" : "bg-zinc-400"}`}
    onclick={(e) => {
      if ($timerActive) return;
      toggleTheme();
      e.currentTarget.blur();
    }}
    onkeydown={(e) => {
      if (e.key === " ") e.preventDefault();
    }}
  >
    <span
      class={`w-4 h-4 sm:w-5 sm:h-5 rounded-full shadow-sm transition-transform duration-200 ${$theme === "dark" ? "translate-x-5 bg-indigo-300" : "translate-x-0 bg-bg"}`}
    ></span>
  </button>
</label>
