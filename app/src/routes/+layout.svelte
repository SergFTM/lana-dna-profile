<script lang="ts">
	import '$lib/styles/global.css';
	import Header from '$lib/components/layout/Header.svelte';
	import ToastContainer from '$lib/components/ui/ToastContainer.svelte';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';

	let { children, data } = $props();

	let isAppRoute = $derived(page.route?.id?.startsWith('/(app)') ?? false);

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<title>LANA DNA Profile</title>
</svelte:head>

<div class="app" data-theme={data.user?.theme ?? 'light'} class:in-app={isAppRoute}>
	{#if !isAppRoute}
		<Header user={data.user} />
	{/if}
	<main class="main" class:no-header={isAppRoute}>
		{@render children()}
	</main>
	<ToastContainer />
</div>

<style>
	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.main {
		flex: 1;
		padding-top: var(--header-height);
	}

	.main.no-header {
		padding-top: 0;
	}
</style>
