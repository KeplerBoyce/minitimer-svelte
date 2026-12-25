<script lang="ts">
  import '../app.css';
  import Header from "$lib/components/Header.svelte";

  let { children } = $props();

  $effect(() => {
    const root = document.documentElement;
    const updateViewport = () => {
      const vv = window.visualViewport;
      if (vv && Math.abs(vv.scale - 1) < 0.01) {
        root.style.setProperty("--app-height", `${Math.round(vv.height)}px`);
        root.style.setProperty("--app-offset-top", `${Math.round(vv.offsetTop)}px`);
      } else if (!vv) {
        root.style.removeProperty("--app-height");
        root.style.setProperty("--app-offset-top", "0px");
      }
    };

    updateViewport();
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);

    return () => {
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  });
</script>

<div class="flex flex-col w-full h-[var(--app-height)] pb-[env(safe-area-inset-bottom)] overflow-hidden">
  <Header />
  <div class="grow w-full min-h-0 overflow-hidden">
    {@render children()}
  </div>
</div>
