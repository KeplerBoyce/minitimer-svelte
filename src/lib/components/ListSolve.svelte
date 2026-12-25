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

  const toggleSelect = (el?: HTMLElement) => {
    if ($popoverIndex === index) {
      $popoverIndex = undefined;
    } else {
      $popoverIndex = index;
    }
    el?.blur();
  };
</script>

<tr
  role="button"
  tabindex="0"
  class={`cursor-pointer select-none touch-manipulation transition-colors duration-150 ${
    $popoverIndex === index
      ? "bg-accent"
      : "hover:bg-accent-hover active:bg-accent-hover"
  }`}
  onclick={(e) => toggleSelect(e.currentTarget)}
  onkeydown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSelect(e.currentTarget);
    }
  }}
>
  <td class="px-2 py-0.5 text-sm whitespace-nowrap opacity-80">
    {$session.solves.length - index}
  </td>
  <td class={`px-2 py-0.5 whitespace-nowrap ${isPbAo5 ? "text-pb" : ""}`}>
    {ao5 !== undefined ? msToString(ao5) : "-"}
  </td>
  <td class={`px-2 py-0.5 pr-3 whitespace-nowrap ${isPbSingle ? "text-pb" : ($session.solves[index].timeMod !== "None" ? "text-red-500" : "")}`}>
    {$session.solves[index].timeMod === "DNF" ? "DNF" : msToString(getAdjustedTime($session.solves[index]))}
  </td>
</tr>
