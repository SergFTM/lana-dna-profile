<script lang="ts">
	interface Props {
		variant?: 'wave' | 'helix' | 'pulse';
	}

	let { variant = 'helix' }: Props = $props();
</script>

<div class="dna-divider" class:wave={variant === 'wave'} class:helix={variant === 'helix'} class:pulse={variant === 'pulse'}>
	{#if variant === 'helix'}
		<svg viewBox="0 0 800 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
			<!-- Strand 1 -->
			<path
				d="M0,30 C50,10 100,50 150,30 C200,10 250,50 300,30 C350,10 400,50 450,30 C500,10 550,50 600,30 C650,10 700,50 750,30 C800,10 800,30 800,30"
				fill="none" stroke="rgba(10,186,181,0.25)" stroke-width="1.5"
			>
				<animate attributeName="d"
					values="M0,30 C50,10 100,50 150,30 C200,10 250,50 300,30 C350,10 400,50 450,30 C500,10 550,50 600,30 C650,10 700,50 750,30 C800,10 800,30 800,30;M0,30 C50,50 100,10 150,30 C200,50 250,10 300,30 C350,50 400,10 450,30 C500,50 550,10 600,30 C650,50 700,10 750,30 C800,50 800,30 800,30;M0,30 C50,10 100,50 150,30 C200,10 250,50 300,30 C350,10 400,50 450,30 C500,10 550,50 600,30 C650,10 700,50 750,30 C800,10 800,30 800,30"
					dur="6s" repeatCount="indefinite"
				/>
			</path>
			<!-- Strand 2 -->
			<path
				d="M0,30 C50,50 100,10 150,30 C200,50 250,10 300,30 C350,50 400,10 450,30 C500,50 550,10 600,30 C650,50 700,10 750,30 C800,50 800,30 800,30"
				fill="none" stroke="rgba(108,92,231,0.18)" stroke-width="1.5"
			>
				<animate attributeName="d"
					values="M0,30 C50,50 100,10 150,30 C200,50 250,10 300,30 C350,50 400,10 450,30 C500,50 550,10 600,30 C650,50 700,10 750,30 C800,50 800,30 800,30;M0,30 C50,10 100,50 150,30 C200,10 250,50 300,30 C350,10 400,50 450,30 C500,10 550,50 600,30 C650,10 700,50 750,30 C800,10 800,30 800,30;M0,30 C50,50 100,10 150,30 C200,50 250,10 300,30 C350,50 400,10 450,30 C500,50 550,10 600,30 C650,50 700,10 750,30 C800,50 800,30 800,30"
					dur="6s" repeatCount="indefinite"
				/>
			</path>
			<!-- Base pair dots -->
			{#each Array(8) as _, i}
				<circle cx={50 + i * 100} cy="30" r="2.5" fill="rgba(10,186,181,0.35)">
					<animate attributeName="r" values="2;3.5;2" dur="3s" begin="{i * 0.3}s" repeatCount="indefinite" />
					<animate attributeName="opacity" values="0.3;0.7;0.3" dur="3s" begin="{i * 0.3}s" repeatCount="indefinite" />
				</circle>
			{/each}
		</svg>
	{:else if variant === 'wave'}
		<svg viewBox="0 0 800 40" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M0,20 Q200,0 400,20 T800,20" fill="none" stroke="rgba(10,186,181,0.2)" stroke-width="1">
				<animate attributeName="d" values="M0,20 Q200,0 400,20 T800,20;M0,20 Q200,40 400,20 T800,20;M0,20 Q200,0 400,20 T800,20" dur="4s" repeatCount="indefinite" />
			</path>
			<path d="M0,20 Q200,40 400,20 T800,20" fill="none" stroke="rgba(108,92,231,0.12)" stroke-width="1">
				<animate attributeName="d" values="M0,20 Q200,40 400,20 T800,20;M0,20 Q200,0 400,20 T800,20;M0,20 Q200,40 400,20 T800,20" dur="4s" repeatCount="indefinite" />
			</path>
		</svg>
	{:else}
		<div class="pulse-line">
			{#each Array(5) as _, i}
				<span class="pulse-dot" style="animation-delay: {i * 0.4}s"></span>
			{/each}
		</div>
	{/if}
</div>

<style>
	.dna-divider {
		width: 100%;
		padding: 8px 0;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.dna-divider svg {
		width: 100%;
		max-width: 600px;
		height: auto;
	}

	.pulse-line {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.pulse-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: rgba(10, 186, 181, 0.4);
		animation: dot-pulse 2s ease-in-out infinite;
	}

	@keyframes dot-pulse {
		0%, 100% { transform: scale(1); opacity: 0.3; box-shadow: 0 0 0 0 rgba(10, 186, 181, 0); }
		50% { transform: scale(1.8); opacity: 0.8; box-shadow: 0 0 12px rgba(10, 186, 181, 0.3); }
	}
</style>
