<script lang="ts">
  import type { Snippet } from "svelte";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";

  let {
    button,
    popover,
  }: {
    button: Snippet,
    popover: Snippet,
  } = $props();

  let open = $state(false);
  let locked = $state(false);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions, a11y_mouse_events_have_key_events, a11y_click_events_have_key_events -->
<div class="relative">
  <div
    onmouseover={() => {
      open = true;
    }}
    onmouseout={() => {
      open = false;
    }}
    onclick={() => {
      if (open) {
        locked = true;
      }
    }}
  >
    {@render button()}
  </div>
  {#if open || locked}
    <div
      transition:fly={{ x: -4, duration: 120, easing: cubicOut }}
      class="absolute inset-0 pointer-events-none"
    >
      {@render popover()}
    </div>
  {/if}
</div>
<svelte:window
  on:click={() => {
    if (!open) {
      locked = false;
    }
  }}
/>
