<script lang="ts">
  import Button from "./general/Button.svelte";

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
    <Button
      class="px-2.5 py-1 text-xs sm:text-sm font-bold"
      onclick={onCancel}
    >
      {cancelText}
    </Button>
    <Button
      variant="danger"
      disabled={inputValue !== sessionName}
      class="px-2.5 py-1 text-xs sm:text-sm font-bold"
      onclick={onConfirm}
    >
      {confirmText}
    </Button>
  </div>
</div>
