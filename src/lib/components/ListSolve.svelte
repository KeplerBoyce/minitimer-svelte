<script lang="ts">
  import { msToString, avgOfN, getAdjustedTime } from "$lib/helpers";
  import { session, pbSingles, pbAo5s, popoverIndex } from "$lib/state";

  let {
    index, // Index inside solves array of chosen session
  }: {
    index: number,
  } = $props();

  let ao5 = $derived(avgOfN($session.solves, index, 5)); // ao5 (ms)
  let isPbSingle = $derived($pbSingles[index]); // True if this is a PB single
  let isPbAo5 = $derived($pbAo5s[index]); // True if this is a PB Ao5
</script>

<div class="flex">
  <button
    type="button"
    class="flex items-center touch-manipulation"
    onclick={(e) => {
      if ($popoverIndex === index) {
        $popoverIndex = undefined;
      } else {
        $popoverIndex = index;
      }
      e.currentTarget.blur();
    }}
  >
    <div class={`w-full flex justify-end items-center transition-colors duration-150 ${$popoverIndex === index ? "bg-accent" : "hover:bg-accent-hover active:bg-accent-hover"} font-mono text-right text-lg`}>
      <p class="min-w-10 text-sm mr-1">
        {$session.solves.length - index}
      </p>
      <p class={`min-w-20 mr-4 ${isPbAo5 ? "text-pb" : ""}`}>
        {ao5 ? msToString(ao5) : "-"}
      </p>
      <p class={`min-w-20 mr-2 ${isPbSingle ? "text-pb" : ($session.solves[index].timeMod !== "None" ? "text-red-500" : "")}`}>
        {$session.solves[index].timeMod === "DNF" ? "DNF" : msToString(getAdjustedTime($session.solves[index]))}
      </p>
    </div>
  </button>
</div>
