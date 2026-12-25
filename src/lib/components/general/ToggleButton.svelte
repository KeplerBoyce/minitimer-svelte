<script lang="ts">
  import type { Snippet } from "svelte";
  import Button from "./Button.svelte";

  let {
    content,
    on = false,
    canDeselect, // True = allows us to click again to deselect
    callback,
    class: className = "",
  }: {
    content: Snippet<[boolean]>,
    on: boolean,
    canDeselect?: boolean,
    callback: () => void,
    class?: string,
  } = $props();

  // Call callback if we just turned the button on, only deselect if it is allowed
  const toggle = () => {
    if (!on) {
      on = true;
      callback();
    } else if (canDeselect) {
      on = false;
    }
  };
</script>

<Button
  active={on}
  class={`overflow-hidden ${className}`}
  onclick={toggle}
  onkeydown={(e) => { e.preventDefault(); }}
>
  {@render content(on)}
</Button>
