<script lang="ts">
  import { CUBE_TYPES } from "$lib/consts";
  import type { CubeType } from "$lib/types";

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
    <button
      type="button"
      role="radio"
      aria-checked={selected === cubeType}
      class={`px-2 py-1.5 rounded-lg border border-line text-sm whitespace-nowrap touch-manipulation ${
        selected === cubeType
          ? "bg-accent font-bold"
          : "bg-control hover:bg-accent-hover"
      }`}
      onclick={(e) => {
        onSelect(cubeType);
        e.currentTarget.blur();
      }}
    >
      {cubeType}
    </button>
  {/each}
</div>
