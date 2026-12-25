<script lang="ts">
  import { session } from "$lib/state";
  import { msToString, getAdjustedTime, avgOfN, getPbAvgOfNSolves } from "$lib/helpers";

  let sessionPbSingle = $derived(getPbAvgOfNSolves($session.solves, 1));
  let sessionPbAo5 = $derived(getPbAvgOfNSolves($session.solves, 5));
  let sessionPbAo12 = $derived(getPbAvgOfNSolves($session.solves, 12));
  let sessionPbAo100 = $derived(getPbAvgOfNSolves($session.solves, 100));

  const formatCurrentAoN = (n: number) => {
    const aoN = avgOfN($session.solves, 0, n);
    return aoN === undefined ? "-" : msToString(aoN);
  };
</script>

<table class="text-center tabular-nums">
  <thead>
    <tr>
      <th></th>
      <th class="font-bold text-sm">
        Current
      </th>
      <th class="font-bold text-sm">
        Best
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="font-bold text-sm">
        Single
      </td>
      <td>
        {$session.solves.length === 0 ? "-" : msToString(getAdjustedTime($session.solves[0]))}
      </td>
      <td>
        {sessionPbSingle ? sessionPbSingle.timeStr : "-"}
      </td>
    </tr>
    <tr>
      <td class="font-bold text-sm">
        Ao5
      </td>
      <td>
        {formatCurrentAoN(5)}
      </td>
      <td>
        {sessionPbAo5 ? sessionPbAo5.timeStr : "-"}
      </td>
    </tr>
    <tr>
      <td class="font-bold text-sm">
        Ao12
      </td>
      <td>
        {formatCurrentAoN(12)}
      </td>
      <td>
        {sessionPbAo12 ? sessionPbAo12.timeStr : "-"}
      </td>
    </tr>
    <tr>
      <td class="font-bold text-sm">
        Ao100
      </td>
      <td>
        {formatCurrentAoN(100)}
      </td>
      <td>
        {sessionPbAo100 ? sessionPbAo100.timeStr : "-"}
      </td>
    </tr>
  </tbody>
</table>
