<script lang="ts">
  import type { Snippet } from "svelte";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";

  let {
    open,
    x = 0,
    y = -6,
    duration = 150,
    children,
  }: {
    open: boolean,
    x?: number,
    y?: number,
    duration?: number,
    children: Snippet,
  } = $props();
</script>

<div class="relative">
  {#if open}
    <div transition:fly|global={{ x, y, duration, easing: cubicOut }}>
      {@render children()}
    </div>
  {/if}
</div>
