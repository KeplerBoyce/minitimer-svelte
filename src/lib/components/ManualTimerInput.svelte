<script lang="ts">
  import { addSolve, chosenSession, generateScrambleForCube, popoverIndex, session, sidebarOpen } from "$lib/state";
  import {
    MAX_TYPED_TIME_DIGITS,
    formatTypedDigits,
    normalizeTypedDigits,
    parseTypedDigitsToMs,
  } from "$lib/helpers";
  import Button from "./general/Button.svelte";
  import MaterialSymbolsKeyboardReturnRounded from "~icons/material-symbols/keyboard-return-rounded";

  let digits = $state("");
  let invalid = $state(false);
  let inputEl: HTMLInputElement | null = $state(null);

  let displayValue = $derived(formatTypedDigits(digits));
  let fontSizeClass = $derived(
    displayValue.length >= 7 ? "text-4xl sm:text-6xl" : "text-5xl sm:text-7xl"
  );

  const isOverlayOpen = (): boolean => {
    if ($sidebarOpen || $popoverIndex !== undefined) return true;
    if (typeof document !== "undefined" && document.querySelector("[data-popover-open]")) {
      return true;
    }
    return false;
  };

  const moveCaretToEnd = () => {
    queueMicrotask(() => {
      if (!inputEl) return;
      const len = inputEl.value.length;
      inputEl.setSelectionRange(len, len);
    });
  };

  const isAllSelected = (): boolean => {
    if (!inputEl || inputEl.value.length === 0) return false;
    return inputEl.selectionStart === 0 && inputEl.selectionEnd === inputEl.value.length;
  };

  const appendDigit = (d: string) => {
    invalid = false;
    if (digits.length >= MAX_TYPED_TIME_DIGITS) return;
    if (digits.length === 0 && d === "0") return;
    digits = digits + d;
    moveCaretToEnd();
  };

  const backspaceDigit = () => {
    invalid = false;
    if (digits.length === 0) return;
    digits = digits.slice(0, -1);
    moveCaretToEnd();
  };

  const clearDigits = () => {
    digits = "";
    invalid = false;
    moveCaretToEnd();
  };

  const submitTime = () => {
    if (digits.length === 0) {
      generateScrambleForCube($session.cube);
      invalid = false;
      inputEl?.focus();
      return;
    }
    const parsed = parseTypedDigitsToMs(digits);
    if (!parsed.valid) {
      invalid = true;
      return;
    }
    addSolve(parsed.ms);
    digits = "";
    invalid = false;
    inputEl?.focus();
  };

  const onInputKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Enter") {
      e.preventDefault();
      submitTime();
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      clearDigits();
      return;
    }
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      if (isAllSelected()) {
        clearDigits();
      } else {
        backspaceDigit();
      }
      return;
    }
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      if (isAllSelected()) {
        digits = "";
      }
      appendDigit(e.key);
      return;
    }
    if (e.key === "Tab") {
      return;
    }
    if (e.key.length === 1) {
      e.preventDefault();
    }
  };

  const onInput = (e: Event) => {
    const target = e.currentTarget as HTMLInputElement;
    invalid = false;
    const next = normalizeTypedDigits(target.value);
    digits = next;
    const formatted = formatTypedDigits(next);
    if (target.value !== formatted) {
      target.value = formatted;
    }
    const len = formatted.length;
    target.setSelectionRange(len, len);
  };

  const onPaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData?.getData("text") ?? "";
    invalid = false;
    digits = normalizeTypedDigits(text);
    moveCaretToEnd();
  };

  const onWindowKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.activeElement === inputEl) return;
    if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      return;
    }
    if (isOverlayOpen()) return;

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      inputEl?.focus();
      appendDigit(e.key);
    } else if (e.key === "Backspace" && digits.length > 0) {
      e.preventDefault();
      inputEl?.focus();
      backspaceDigit();
    } else if (e.key === "Enter") {
      if (e.target instanceof Element && e.target.closest('button, a, [role="button"]')) return;
      e.preventDefault();
      inputEl?.focus();
      submitTime();
    } else if (e.key === "Escape" && digits.length > 0) {
      e.preventDefault();
      clearDigits();
    }
  };

  // Focus input on mount when entering typing mode
  $effect(() => {
    queueMicrotask(() => {
      inputEl?.focus();
    });
  });

  // Clear pending entry when switching sessions
  $effect(() => {
    $chosenSession;
    digits = "";
    invalid = false;
  });
</script>

<div data-no-timer class="w-full flex justify-center px-2">
  <div
    class={`w-full max-w-[20rem] sm:max-w-[24rem] flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-surface border transition-colors ${
      invalid
        ? "border-diff-red focus-within:border-diff-red focus-within:ring-2 focus-within:ring-diff-red/25"
        : "border-line focus-within:border-pb focus-within:ring-2 focus-within:ring-pb/25"
    }`}
  >
    <div class="w-9 shrink-0 lg:hidden" aria-hidden="true"></div>

    <input
      bind:this={inputEl}
      type="text"
      inputmode="numeric"
      enterkeyhint="done"
      autocomplete="off"
      autocorrect="off"
      spellcheck={false}
      aria-label="Enter solve time"
      placeholder="0.00"
      value={displayValue}
      onkeydown={onInputKeyDown}
      oninput={onInput}
      onpaste={onPaste}
      onclick={moveCaretToEnd}
      class={`min-w-0 grow bg-transparent text-center font-mono tabular-nums leading-tight outline-none placeholder:text-text/30 ${fontSizeClass}`}
    />

    <Button
      aria-label={digits.length === 0 ? "Next scramble" : "Submit solve time"}
      title={digits.length === 0 ? "Next scramble (Enter)" : "Submit (Enter)"}
      blurOnClick={false}
      class="w-9 h-9 shrink-0 flex lg:hidden items-center justify-center"
      onclick={submitTime}
    >
      <MaterialSymbolsKeyboardReturnRounded style="font-size: 20px" />
    </Button>
  </div>
</div>

<svelte:window on:keydown={onWindowKeyDown} />
