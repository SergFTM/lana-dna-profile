<script lang="ts">
	import FooterNav from '$lib/components/layout/FooterNav.svelte';

	let { children } = $props();
</script>

<div class="app-layout">
	{@render children()}
</div>

<FooterNav />

<style>
	.app-layout {
		padding-bottom: var(--footer-height);
	}

	@media (min-width: 769px) {
		.app-layout {
			padding-bottom: 0;
			padding-top: var(--header-height);
		}
	}
</style>
