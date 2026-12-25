<script lang="ts">
  let {
    text,
    confirmText = "Confirm",
    cancelText = "Cancel",
    sessionName,
    onCancel,
    onConfirm,
  }: {
    text: string,
    confirmText?: string,
    cancelText?: string,
    sessionName: string,
    onCancel: () => void,
    onConfirm: () => void,
  } = $props();

  let inputValue = $state("");
  let inputEl: HTMLInputElement | null = $state(null);
</script>

<div class="flex flex-col gap-2">
  <p class="text-xs sm:text-sm leading-snug">
    {text}
  </p>

  <p class="text-xs sm:text-sm italic opacity-50">
    Type the session name below to confirm.
  </p>
  <input
    bind:this={inputEl}
    type="text"
    bind:value={inputValue}
    placeholder="Confirm session name..."
    maxlength="40"
    class="border border-line bg-bg rounded-lg px-2.5 py-1.5 sm:py-1 text-base sm:text-sm w-full"
  />

  <div class="flex justify-end gap-1.5">
    <button
      type="button"
      class="px-2.5 py-1 transition rounded-lg border border-line bg-control hover:bg-accent-hover text-xs sm:text-sm font-bold touch-manipulation"
      onclick={onCancel}
    >
      {cancelText}
    </button>
    <button
      type="button"
      disabled={inputValue !== sessionName}
      class="px-2.5 py-1 transition rounded-lg bg-btn-red text-xs sm:text-sm font-bold touch-manipulation text-white disabled:text-inherit disabled:bg-control disabled:opacity-50"
      onclick={onConfirm}
    >
      {confirmText}
    </button>
  </div>
</div>
