<script lang="ts">
	/**
	 * Animated DNA arch/gateway — inspired by the nature DNA arch from the mood board.
	 * A decorative arch shape made of DNA-like double helix structure.
	 */
	import { onMount } from 'svelte';

	let visible = $state(false);

	onMount(() => {
		const timer = setTimeout(() => visible = true, 200);
		return () => clearTimeout(timer);
	});
</script>

<div class="dna-arch" class:visible>
	<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<linearGradient id="arch-grad-1" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0%" stop-color="#0ABAB5" stop-opacity="0.4" />
				<stop offset="50%" stop-color="#6C5CE7" stop-opacity="0.3" />
				<stop offset="100%" stop-color="#0ABAB5" stop-opacity="0.4" />
			</linearGradient>
			<linearGradient id="arch-grad-2" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0%" stop-color="#6C5CE7" stop-opacity="0.3" />
				<stop offset="50%" stop-color="#0ABAB5" stop-opacity="0.4" />
				<stop offset="100%" stop-color="#6C5CE7" stop-opacity="0.3" />
			</linearGradient>
		</defs>

		<!-- Arch strand 1 -->
		<path
			d="M30,170 C30,60 80,15 150,15 C220,15 270,60 270,170"
			fill="none" stroke="url(#arch-grad-1)" stroke-width="2" stroke-linecap="round"
		>
			<animate attributeName="d"
				values="M30,170 C30,60 80,15 150,15 C220,15 270,60 270,170;M30,170 C30,65 85,20 150,20 C215,20 270,65 270,170;M30,170 C30,60 80,15 150,15 C220,15 270,60 270,170"
				dur="8s" repeatCount="indefinite"
			/>
		</path>

		<!-- Arch strand 2 -->
		<path
			d="M45,170 C45,75 90,30 150,30 C210,30 255,75 255,170"
			fill="none" stroke="url(#arch-grad-2)" stroke-width="2" stroke-linecap="round"
		>
			<animate attributeName="d"
				values="M45,170 C45,75 90,30 150,30 C210,30 255,75 255,170;M45,170 C45,70 85,25 150,25 C215,25 255,70 255,170;M45,170 C45,75 90,30 150,30 C210,30 255,75 255,170"
				dur="8s" repeatCount="indefinite"
			/>
		</path>

		<!-- Cross connections (base pairs) along the arch -->
		{#each Array(9) as _, i}
			{@const t = (i + 1) / 10}
			{@const angle = Math.PI * (1 - t)}
			{@const outerR = 120}
			{@const innerR = 105}
			{@const cx = 150}
			{@const cy = 170}
			{@const x1 = cx + Math.cos(angle) * outerR}
			{@const y1 = cy - Math.sin(angle) * outerR}
			{@const x2 = cx + Math.cos(angle) * innerR}
			{@const y2 = cy - Math.sin(angle) * innerR}
			<line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(10,186,181,0.2)" stroke-width="1">
				<animate attributeName="opacity" values="0.15;0.4;0.15" dur="{2 + i * 0.3}s" repeatCount="indefinite" />
			</line>
			<circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r="1.5" fill="rgba(10,186,181,0.4)">
				<animate attributeName="r" values="1;2.5;1" dur="{2.5 + i * 0.2}s" repeatCount="indefinite" />
			</circle>
		{/each}

		<!-- Glowing particles along the arch -->
		{#each [0.15, 0.35, 0.55, 0.75, 0.9] as t, i}
			{@const angle = Math.PI * (1 - t)}
			{@const r = 112}
			{@const px = 150 + Math.cos(angle) * r}
			{@const py = 170 - Math.sin(angle) * r}
			<circle cx={px} cy={py} r="3" fill="rgba(10,186,181,0.15)">
				<animate attributeName="r" values="2;5;2" dur="{3 + i * 0.5}s" repeatCount="indefinite" />
				<animate attributeName="opacity" values="0.1;0.3;0.1" dur="{3 + i * 0.5}s" repeatCount="indefinite" />
			</circle>
		{/each}
	</svg>
</div>

<style>
	.dna-arch {
		width: 100%;
		max-width: 300px;
		margin: 0 auto;
		opacity: 0;
		transform: scale(0.9);
		transition: opacity 1s ease, transform 1s ease;
	}

	.dna-arch.visible {
		opacity: 1;
		transform: scale(1);
	}

	svg {
		width: 100%;
		height: auto;
	}
</style>
