<script lang="ts">
  import { sessions, chosenSession, session } from "$lib/state";
  import { DEFAULT_SESSION } from "$lib/consts";

  let {
    close, // Callback for closing session options popover
  }: {
    close: () => void,
  } = $props();

  let inputValue = $state($session.name === "[no name]" ? "" : $session.name);

  $effect(() => {
    inputValue = $session.name === "[no name]" ? "" : $session.name;
  });

  const updateSessionName = (name: string) => {
    if (name === "") {
      $sessions[$chosenSession].name = "[no name]";
    } else {
      $sessions[$chosenSession].name = name;
    }
    $sessions = $sessions;
  };

  const createSession = () => {
    $sessions.splice(0, 0, { ...DEFAULT_SESSION, solves: [] });
    $sessions = $sessions;
    $chosenSession = 0;
    close();
  };

  const clearSolves = () => {
    $sessions[$chosenSession].solves = [];
    $sessions = $sessions;
  };

  const deleteSession = () => {
    if ($sessions.length <= 1) {
      $sessions = [{ ...DEFAULT_SESSION, solves: [] }];
      $chosenSession = 0;
      close();
      return;
    }
    $sessions.splice($chosenSession, 1);
    $sessions = $sessions;
    if ($chosenSession >= $sessions.length) {
      $chosenSession = $sessions.length - 1;
    }
    close();
  };
</script>

<h2 class="font-bold text-sm whitespace-nowrap mb-1">
  Session Name
</h2>
<input
  type="text"
  bind:value={inputValue}
  oninput={() => {
    updateSessionName(inputValue);
  }}
  placeholder="[no name]"
  class="border border-line bg-surface rounded-lg px-2 py-1 text-base sm:text-sm w-full"
>

<h2 class="font-bold text-sm whitespace-nowrap mt-2 mb-1">
  Session Management
</h2>
<button
  type="button"
  class="bg-btn-blue text-white rounded-lg px-3 py-1.5 sm:px-2 sm:py-1 font-bold text-sm whitespace-nowrap mb-2 touch-manipulation"
  onclick={createSession}
>
  Create New
</button>

<p class="italic text-xs sm:text-sm text-center whitespace-nowrap mb-1">
  Click and hold to select:
</p>
<div class="flex flex-wrap gap-1.5 justify-center">
  <button
    type="button"
    class="bg-btn-red text-white rounded-lg px-2.5 py-1.5 sm:px-2 sm:py-1 font-bold text-sm whitespace-nowrap touch-manipulation"
    onclick={clearSolves}
  >
    Clear All Solves
  </button>
  <button
    type="button"
    class="bg-btn-red text-white rounded-lg px-2.5 py-1.5 sm:px-2 sm:py-1 font-bold text-sm touch-manipulation"
    onclick={deleteSession}
  >
    Delete
  </button>
</div>
