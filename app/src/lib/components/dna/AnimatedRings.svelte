<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		size?: number;
		rings?: number;
		colors?: string[];
	}

	let { size = 200, rings = 3, colors = ['rgba(10,186,181,0.2)', 'rgba(108,92,231,0.15)', 'rgba(255,107,107,0.1)'] }: Props = $props();

	let visible = $state(false);

	onMount(() => {
		const timer = setTimeout(() => visible = true, 100);
		return () => clearTimeout(timer);
	});
</script>

<div class="rings-wrap" class:visible style="width: {size}px; height: {size}px">
	{#each Array(rings) as _, i}
		{@const ringSize = ((i + 1) / rings) * 100}
		<div
			class="ring"
			style="
				width: {ringSize}%;
				height: {ringSize}%;
				border-color: {colors[i % colors.length]};
				animation-duration: {6 + i * 4}s;
				animation-direction: {i % 2 === 0 ? 'normal' : 'reverse'};
			"
		>
			<!-- Orbiting dot -->
			<div
				class="orbit-dot"
				style="
					background: {colors[i % colors.length].replace(/[\d.]+\)$/, '0.6)')};
					animation-duration: {6 + i * 4}s;
					animation-direction: {i % 2 === 0 ? 'normal' : 'reverse'};
				"
			></div>
		</div>
	{/each}
	<div class="core-dot"></div>
</div>

<style>
	.rings-wrap {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transform: scale(0.8);
		transition: opacity 0.8s ease, transform 0.8s ease;
	}

	.rings-wrap.visible {
		opacity: 1;
		transform: scale(1);
	}

	.ring {
		position: absolute;
		border-radius: 50%;
		border: 1.5px solid;
		animation: ring-spin linear infinite;
	}

	.orbit-dot {
		position: absolute;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		top: -2.5px;
		left: 50%;
		transform: translateX(-50%);
		animation: ring-spin linear infinite;
		box-shadow: 0 0 8px currentColor;
	}

	.core-dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: radial-gradient(circle, #0ABAB5, rgba(10, 186, 181, 0.2));
		box-shadow: 0 0 20px rgba(10, 186, 181, 0.3);
		animation: core-pulse 3s ease-in-out infinite;
	}

	@keyframes ring-spin {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}

	@keyframes core-pulse {
		0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(10, 186, 181, 0.3); }
		50% { transform: scale(1.3); box-shadow: 0 0 30px rgba(10, 186, 181, 0.5); }
	}
</style>
