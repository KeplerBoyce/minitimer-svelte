<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  let {
    variant = "default",
    active = false,
    type = "button",
    blurOnClick = true,
    el = $bindable<HTMLButtonElement | null>(null),
    class: className = "",
    onclick,
    children,
    ...restProps
  }: Omit<HTMLButtonAttributes, "class"> & {
    variant?: "default" | "danger",
    active?: boolean,
    blurOnClick?: boolean,
    el?: HTMLButtonElement | null,
    class?: string,
    children: Snippet,
  } = $props();

  let stateClasses = $derived(
    variant === "danger"
      ? (active ? "bg-danger" : "bg-control enabled:hover:bg-danger-hover enabled:active:bg-danger")
      : (active ? "bg-accent" : "bg-control enabled:hover:bg-accent-hover enabled:active:bg-accent")
  );
</script>

<button
  bind:this={el}
  {type}
  class={`border border-line rounded-lg transition-colors duration-150 touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed ${stateClasses} ${className}`}
  onclick={(e) => {
    onclick?.(e);
    if (blurOnClick) {
      e.currentTarget.blur();
    }
  }}
  {...restProps}
>
  {@render children()}
</button>
