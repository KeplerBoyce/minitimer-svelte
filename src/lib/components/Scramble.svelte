<script lang="ts">
  import { scramble } from "$lib/state";

  let textSizeClass = $derived(
    $scramble.length > 140
      ? "text-sm sm:text-lg"
      : $scramble.length > 70
        ? "text-base sm:text-xl"
        : "text-lg sm:text-2xl"
  );
</script>

<div
  data-no-timer
  class="w-full max-w-[60rem] max-h-24 sm:max-h-36 overflow-y-auto px-1 select-text"
>
  <p class={`${textSizeClass} text-center leading-snug`}>
    {$scramble}
  </p>
</div>
