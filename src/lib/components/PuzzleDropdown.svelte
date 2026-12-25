<script lang="ts">
  import { sessions, chosenSession, session, scramble } from "$lib/state";
  import { CUBE_TYPES, CUBE_TYPE_MAP, SG } from "$lib/consts";
  import Dropdown from "./general/Dropdown.svelte";
</script>

<Dropdown>
  {#snippet buttonContent(open)}
    <div class={`border border-line rounded-lg min-w-16 px-2.5 py-1 sm:px-2 sm:py-0 whitespace-nowrap text-sm sm:text-base ${open ? "bg-accent" : "bg-control hover:bg-accent-hover"}`}>
      {$session.cube}
    </div>
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-control border border-line rounded-lg shadow-lg overflow-y-auto max-h-60 min-w-28">
      {#each CUBE_TYPES as cubeType, i}
        <button
          type="button"
          class={`px-3 py-1.5 sm:px-2 sm:py-0.5 text-left hover:bg-accent-hover active:bg-accent whitespace-nowrap text-sm sm:text-base touch-manipulation ${cubeType === $session.cube ? "bg-accent" : ""} ${i < CUBE_TYPES.length - 1 ? "border-b border-line" : ""}`}
          onclick={(e) => {
            $sessions[$chosenSession].cube = cubeType;
            $scramble = SG.setType(CUBE_TYPE_MAP[cubeType]).get(1)[0].scramble_string;
            e.currentTarget.blur();
            close();
          }}
        >
          {cubeType}
        </button>
      {/each}
    </div>
  {/snippet}
</Dropdown>
