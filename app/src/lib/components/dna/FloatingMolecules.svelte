<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		count?: number;
		opacity?: number;
	}

	let { count = 12, opacity = 0.5 }: Props = $props();

	let molecules = $state<{ x: number; y: number; size: number; delay: number; duration: number; type: 'circle' | 'hex' | 'ring' }[]>([]);

	onMount(() => {
		const types: ('circle' | 'hex' | 'ring')[] = ['circle', 'hex', 'ring'];
		molecules = Array.from({ length: count }, () => ({
			x: Math.random() * 100,
			y: Math.random() * 100,
			size: 4 + Math.random() * 12,
			delay: Math.random() * 8,
			duration: 15 + Math.random() * 20,
			type: types[Math.floor(Math.random() * types.length)]
		}));
	});
</script>

<div class="molecules-field" style="opacity: {opacity}">
	<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
		{#each molecules as m, i}
			<g style="animation: mol-float {m.duration}s ease-in-out {m.delay}s infinite alternate">
				{#if m.type === 'circle'}
					<circle cx={m.x} cy={m.y} r={m.size / 8} fill="none" stroke="rgba(10,186,181,0.25)" stroke-width="0.15">
						<animate attributeName="r" values="{m.size / 8};{m.size / 6};{m.size / 8}" dur="{m.duration / 2}s" repeatCount="indefinite" />
					</circle>
					<circle cx={m.x} cy={m.y} r={m.size / 20} fill="rgba(10,186,181,0.3)">
						<animate attributeName="opacity" values="0.3;0.6;0.3" dur="{m.duration / 3}s" repeatCount="indefinite" />
					</circle>
				{:else if m.type === 'hex'}
					<polygon
						points="{m.x},{m.y - m.size/7} {m.x + m.size/8},{m.y - m.size/14} {m.x + m.size/8},{m.y + m.size/14} {m.x},{m.y + m.size/7} {m.x - m.size/8},{m.y + m.size/14} {m.x - m.size/8},{m.y - m.size/14}"
						fill="none"
						stroke="rgba(108,92,231,0.2)"
						stroke-width="0.12"
					>
						<animate attributeName="opacity" values="0.15;0.4;0.15" dur="{m.duration / 2}s" repeatCount="indefinite" />
					</polygon>
				{:else}
					<circle cx={m.x} cy={m.y} r={m.size / 6} fill="none" stroke="rgba(10,186,181,0.15)" stroke-width="0.08" stroke-dasharray="0.5 0.3">
						<animateTransform attributeName="transform" type="rotate" from="0 {m.x} {m.y}" to="360 {m.x} {m.y}" dur="{m.duration}s" repeatCount="indefinite" />
					</circle>
					<circle cx={m.x} cy={m.y} r={m.size / 12} fill="none" stroke="rgba(108,92,231,0.12)" stroke-width="0.08" stroke-dasharray="0.3 0.5">
						<animateTransform attributeName="transform" type="rotate" from="360 {m.x} {m.y}" to="0 {m.x} {m.y}" dur="{m.duration * 0.7}s" repeatCount="indefinite" />
					</circle>
				{/if}
			</g>

			<!-- Connections to nearby molecules -->
			{#if i < molecules.length - 1}
				{@const next = molecules[(i + 3) % molecules.length]}
				{@const dist = Math.hypot(m.x - next.x, m.y - next.y)}
				{#if dist < 35}
					<line x1={m.x} y1={m.y} x2={next.x} y2={next.y} stroke="rgba(10,186,181,0.06)" stroke-width="0.06">
						<animate attributeName="opacity" values="0.04;0.1;0.04" dur="{m.duration / 2}s" repeatCount="indefinite" />
					</line>
				{/if}
			{/if}
		{/each}
	</svg>
</div>

<style>
	.molecules-field {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		z-index: 0;
	}

	svg {
		width: 100%;
		height: 100%;
	}

	@keyframes mol-float {
		from { transform: translate(0, 0); }
		to { transform: translate(2px, -4px); }
	}
</style>
