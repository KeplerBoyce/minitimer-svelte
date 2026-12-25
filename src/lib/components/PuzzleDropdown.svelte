<script lang="ts">
  import { sessions, chosenSession, session, scramble } from "$lib/state";
  import { CUBE_TYPES, CUBE_TYPE_MAP, SG } from "$lib/consts";
  import Dropdown from "./general/Dropdown.svelte";
</script>

<Dropdown>
  {#snippet buttonContent(open)}
    <div class={`border border-black rounded-lg min-w-16 px-2.5 py-1 sm:px-2 sm:py-0 whitespace-nowrap text-sm sm:text-base ${open ? "bg-fuchsia-200" : "bg-slate-100 hover:bg-fuchsia-100"}`}>
      {$session.cube}
    </div>
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-slate-100 border border-black rounded-lg shadow-lg overflow-y-auto max-h-60 min-w-28">
      {#each CUBE_TYPES as cubeType, i}
        <button
          type="button"
          class={`px-3 py-1.5 sm:px-2 sm:py-0.5 text-left hover:bg-fuchsia-100 active:bg-fuchsia-200 whitespace-nowrap text-sm sm:text-base touch-manipulation ${cubeType === $session.cube ? "bg-fuchsia-200" : ""} ${i < CUBE_TYPES.length - 1 ? "border-b border-black" : ""}`}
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
