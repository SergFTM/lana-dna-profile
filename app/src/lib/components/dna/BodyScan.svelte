<script lang="ts">
	/**
	 * Animated body scan visualization — digital human body with scanning line
	 * Inspired by the mood board's digital body scan imagery
	 */
</script>

<div class="body-scan">
	<svg viewBox="0 0 120 240" xmlns="http://www.w3.org/2000/svg">
		<!-- Body silhouette -->
		<defs>
			<linearGradient id="body-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#0ABAB5" stop-opacity="0.25" />
				<stop offset="50%" stop-color="#6C5CE7" stop-opacity="0.15" />
				<stop offset="100%" stop-color="#0ABAB5" stop-opacity="0.2" />
			</linearGradient>
			<linearGradient id="scan-line-grad" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0%" stop-color="transparent" />
				<stop offset="30%" stop-color="#0ABAB5" stop-opacity="0.6" />
				<stop offset="50%" stop-color="#0ABAB5" stop-opacity="1" />
				<stop offset="70%" stop-color="#0ABAB5" stop-opacity="0.6" />
				<stop offset="100%" stop-color="transparent" />
			</linearGradient>
			<clipPath id="body-clip">
				<path d="M60,12 C52,12 46,18 46,26 C46,34 52,40 60,40 C68,40 74,34 74,26 C74,18 68,12 60,12 M50,42 C36,44 28,52 26,64 L24,90 C24,94 28,96 32,94 L38,88 L36,130 L30,186 C29,192 34,196 38,194 L42,188 L50,146 L56,188 C56,188 56,200 60,200 C64,200 64,188 64,188 L70,146 L78,188 L82,194 C86,196 91,192 90,186 L84,130 L82,88 L88,94 C92,96 96,94 96,90 L94,64 C92,52 84,44 70,42 Z" />
				</clipPath>
		</defs>

		<!-- Body outline -->
		<path
			d="M60,12 C52,12 46,18 46,26 C46,34 52,40 60,40 C68,40 74,34 74,26 C74,18 68,12 60,12 M50,42 C36,44 28,52 26,64 L24,90 C24,94 28,96 32,94 L38,88 L36,130 L30,186 C29,192 34,196 38,194 L42,188 L50,146 L56,188 C56,188 56,200 60,200 C64,200 64,188 64,188 L70,146 L78,188 L82,194 C86,196 91,192 90,186 L84,130 L82,88 L88,94 C92,96 96,94 96,90 L94,64 C92,52 84,44 70,42 Z"
			fill="url(#body-grad)"
			stroke="rgba(10,186,181,0.3)"
			stroke-width="0.8"
		/>

		<!-- Data points / markers on body -->
		{#each [
			{ cx: 60, cy: 26, label: 'Мозг' },
			{ cx: 60, cy: 65, label: 'Сердце' },
			{ cx: 54, cy: 80, label: 'Печень' },
			{ cx: 60, cy: 105, label: 'Кишечник' },
			{ cx: 42, cy: 60, label: 'Плечо' },
		] as point, i}
			<circle cx={point.cx} cy={point.cy} r="2" fill="#0ABAB5" opacity="0.6">
				<animate attributeName="r" values="1.5;3;1.5" dur="{2 + i * 0.5}s" repeatCount="indefinite" />
				<animate attributeName="opacity" values="0.4;0.9;0.4" dur="{2 + i * 0.5}s" repeatCount="indefinite" />
			</circle>
			<circle cx={point.cx} cy={point.cy} r="6" fill="none" stroke="rgba(10,186,181,0.15)" stroke-width="0.5">
				<animate attributeName="r" values="4;8;4" dur="{2 + i * 0.5}s" repeatCount="indefinite" />
				<animate attributeName="opacity" values="0.3;0;0.3" dur="{2 + i * 0.5}s" repeatCount="indefinite" />
			</circle>
		{/each}

		<!-- Scanning line -->
		<rect x="15" y="0" width="90" height="2" fill="url(#scan-line-grad)" opacity="0.7">
			<animate attributeName="y" values="-5;210;-5" dur="4s" repeatCount="indefinite" />
		</rect>

		<!-- DNA data stream (right side) -->
		{#each Array(8) as _, i}
			<text x="102" y={20 + i * 25} font-size="4" fill="rgba(10,186,181,0.3)" font-family="monospace">
				{['ATCG', 'GCTA', 'TAGC', 'CGAT', 'TTAG', 'AACG', 'GTTA', 'CCGA'][i]}
				<animate attributeName="opacity" values="0.1;0.5;0.1" dur="{1.5 + i * 0.3}s" repeatCount="indefinite" />
			</text>
		{/each}
	</svg>
</div>

<style>
	.body-scan {
		width: 100%;
		max-width: 160px;
		margin: 0 auto;
	}

	svg {
		width: 100%;
		height: auto;
	}
</style>
