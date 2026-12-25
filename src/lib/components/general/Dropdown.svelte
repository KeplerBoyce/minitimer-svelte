<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    buttonContent, // Content inside of button to open dropdown
    dropdownContent, // Content inside the dropdown menu
    leftSide = false, // True if dropdown expands to left instead of right
    ariaLabel,
  }: {
    buttonContent: Snippet<[boolean]>,
    dropdownContent: Snippet<[() => void]>,
    leftSide?: boolean,
    ariaLabel?: string,
  } = $props();

  let open = $state(false);
  let containerEl: HTMLDivElement | null = $state(null);

  const onWindowClick = (e: MouseEvent) => {
    if (!open) return;
    if (containerEl && (e.composedPath().includes(containerEl) || (e.target instanceof Node && containerEl.contains(e.target)))) {
      return;
    }
    open = false;
  };

  const onWindowKeyDown = (e: KeyboardEvent) => {
    if (open && e.key === "Escape") {
      open = false;
    }
  };
</script>

<div
  bind:this={containerEl}
  data-no-timer
  data-popover-open={open ? "" : undefined}
  class="flex flex-col"
>
  <button
    type="button"
    aria-label={ariaLabel}
    aria-expanded={open}
    class="touch-manipulation"
    onclick={(e) => {
      open = !open;
      e.currentTarget.blur();
    }}
  >
    {@render buttonContent(open)}
  </button>
  <div class="relative z-50">
    <div class={`min-w-full absolute top-1 ${leftSide ? "right-0" : "left-0"}`}>
      {#if open}
        {@render dropdownContent(() => {
          open = false;
        })}
      {/if}
    </div>
  </div>
</div>

<svelte:window on:click={onWindowClick} on:keydown={onWindowKeyDown} />
