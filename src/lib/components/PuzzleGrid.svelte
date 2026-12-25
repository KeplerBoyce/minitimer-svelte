<script lang="ts">
  import { CUBE_TYPES } from "$lib/consts";
  import type { CubeType } from "$lib/types";
  import Button from "./general/Button.svelte";

  let {
    selected,
    onSelect,
  }: {
    selected: CubeType,
    onSelect: (cube: CubeType) => void,
  } = $props();
</script>

<div class="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Puzzle type">
  {#each CUBE_TYPES as cubeType}
    <Button
      role="radio"
      aria-checked={selected === cubeType}
      active={selected === cubeType}
      class={`px-2 py-1.5 text-sm whitespace-nowrap ${selected === cubeType ? "font-bold" : ""}`}
      onclick={() => {
        onSelect(cubeType);
      }}
    >
      {cubeType}
    </Button>
  {/each}
</div>
