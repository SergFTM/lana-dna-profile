<script lang="ts">
	/**
	 * Animated microscope-style circular view with floating cells/molecules
	 * Inspired by the lab/microscope imagery in the mood board
	 */
	interface Props {
		size?: number;
	}

	let { size = 200 }: Props = $props();
</script>

<div class="microscope-view" style="width: {size}px; height: {size}px">
	<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<radialGradient id="scope-bg">
				<stop offset="0%" stop-color="rgba(232,250,249,0.9)" />
				<stop offset="70%" stop-color="rgba(10,186,181,0.05)" />
				<stop offset="100%" stop-color="rgba(10,186,181,0.15)" />
			</radialGradient>
			<clipPath id="scope-clip">
				<circle cx="100" cy="100" r="90" />
			</clipPath>
		</defs>

		<!-- Outer ring -->
		<circle cx="100" cy="100" r="95" fill="none" stroke="rgba(10,186,181,0.2)" stroke-width="1.5" />
		<circle cx="100" cy="100" r="90" fill="url(#scope-bg)" />

		<g clip-path="url(#scope-clip)">
			<!-- Floating cells -->
			{#each Array(6) as _, i}
				{@const cx = 40 + (i % 3) * 50 + Math.sin(i) * 15}
				{@const cy = 50 + Math.floor(i / 3) * 70 + Math.cos(i) * 10}
				{@const r = 12 + (i % 3) * 5}
				<g>
					<ellipse cx={cx} cy={cy} rx={r} ry={r * 0.85}
						fill="rgba(10,186,181,0.06)"
						stroke="rgba(10,186,181,0.2)"
						stroke-width="0.5"
					>
						<animate attributeName="cx" values="{cx};{cx + 5};{cx - 3};{cx}" dur="{8 + i * 2}s" repeatCount="indefinite" />
						<animate attributeName="cy" values="{cy};{cy - 4};{cy + 6};{cy}" dur="{10 + i * 1.5}s" repeatCount="indefinite" />
					</ellipse>
					<!-- Nucleus -->
					<circle cx={cx} cy={cy} r={r * 0.3} fill="rgba(108,92,231,0.15)" stroke="rgba(108,92,231,0.2)" stroke-width="0.3">
						<animate attributeName="cx" values="{cx};{cx + 5};{cx - 3};{cx}" dur="{8 + i * 2}s" repeatCount="indefinite" />
						<animate attributeName="cy" values="{cy};{cy - 4};{cy + 6};{cy}" dur="{10 + i * 1.5}s" repeatCount="indefinite" />
					</circle>
				</g>
			{/each}

			<!-- Small particles -->
			{#each Array(10) as _, i}
				{@const px = 35 + ((i * 47 + 13) % 130)}
				{@const py = 35 + ((i * 61 + 29) % 130)}
				<circle cx={px} cy={py} r="1.5" fill="rgba(10,186,181,0.35)">
					<animate attributeName="cx" values="{px};{px + 8};{px - 5};{px}" dur="{6 + i}s" repeatCount="indefinite" />
					<animate attributeName="cy" values="{py};{py - 6};{py + 8};{py}" dur="{7 + i * 0.8}s" repeatCount="indefinite" />
					<animate attributeName="opacity" values="0.2;0.5;0.2" dur="{3 + i * 0.4}s" repeatCount="indefinite" />
				</circle>
			{/each}
		</g>

		<!-- Crosshair -->
		<line x1="100" y1="5" x2="100" y2="25" stroke="rgba(10,186,181,0.15)" stroke-width="0.5" />
		<line x1="100" y1="175" x2="100" y2="195" stroke="rgba(10,186,181,0.15)" stroke-width="0.5" />
		<line x1="5" y1="100" x2="25" y2="100" stroke="rgba(10,186,181,0.15)" stroke-width="0.5" />
		<line x1="175" y1="100" x2="195" y2="100" stroke="rgba(10,186,181,0.15)" stroke-width="0.5" />

		<!-- Focus ring -->
		<circle cx="100" cy="100" r="65" fill="none" stroke="rgba(10,186,181,0.08)" stroke-width="0.5" stroke-dasharray="3 2">
			<animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="30s" repeatCount="indefinite" />
		</circle>
	</svg>
</div>

<style>
	.microscope-view {
		flex-shrink: 0;
	}

	svg {
		width: 100%;
		height: 100%;
	}
</style>
