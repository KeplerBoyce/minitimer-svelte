<script lang="ts">
  import { sessions, chosenSession, session, scramble } from "$lib/state";
  import { CUBE_TYPE_MAP, SG } from "$lib/consts";
  import Dropdown from "./general/Dropdown.svelte";
</script>

<Dropdown>
  {#snippet buttonContent(open)}
    <div class={`border border-black rounded-lg min-w-16 max-w-36 sm:max-w-40 px-2.5 py-1 sm:px-2 sm:py-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm sm:text-base ${open ? "bg-emerald-200" : "bg-slate-100 hover:bg-emerald-100"}`}>
      {$session.name}
    </div>
  {/snippet}
  {#snippet dropdownContent(close)}
    <div class="flex flex-col bg-slate-100 border border-black rounded-lg shadow-lg overflow-y-auto max-h-60 min-w-32">
      {#each $sessions as s, i}
        <button
          type="button"
          class={`px-3 py-1.5 sm:px-2 sm:py-0.5 text-left max-w-44 text-ellipsis overflow-hidden hover:bg-emerald-100 active:bg-emerald-200 whitespace-nowrap text-sm sm:text-base touch-manipulation ${i === $chosenSession ? "bg-emerald-200" : ""} ${i < $sessions.length - 1 ? "border-b border-black" : ""}`}
          onclick={(e) => {
            $chosenSession = i;
            $scramble = SG.setType(CUBE_TYPE_MAP[$sessions[$chosenSession].cube]).get(1)[0].scramble_string;
            e.currentTarget.blur();
            close();
          }}
        >
          {s.name}
        </button>
      {/each}
    </div>
  {/snippet}
</Dropdown>
