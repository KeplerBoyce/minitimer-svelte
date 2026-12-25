<script lang="ts">
	import '../app.css';
  import Header from "$lib/components/Header.svelte";

	let { children } = $props();
</script>

<div class="flex flex-col w-full h-screen h-dvh overflow-hidden">
  <Header />
  <div class="grow w-full min-h-0 overflow-hidden">
    {@render children()}
  </div>
</div>
