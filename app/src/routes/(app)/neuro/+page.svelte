<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import AnimatedRings from '$lib/components/dna/AnimatedRings.svelte';

	const metrics = [
		{ label: 'Стрессоустойчивость', value: 58, icon: '🧘' },
		{ label: 'Качество сна', value: 72, icon: '😴' },
		{ label: 'Когнитивная гибкость', value: 81, icon: '🧩' },
		{ label: 'Нейропластичность', value: 65, icon: '🔄' },
		{ label: 'Серотонин (5-HT)', value: 42, icon: '🌊' },
		{ label: 'Дофамин', value: 77, icon: '⚡' }
	];

	const insights = [
		{ title: 'COMT — медленный метаболизм', desc: 'Ваш вариант гена COMT приводит к более медленному расщеплению катехоламинов. Это означает более длительный эффект стресса, но также лучшую концентрацию в спокойной обстановке.', tag: 'Генотип' },
		{ title: 'Мелатонин — вечерний хронотип', desc: 'Вариант rs4753426 указывает на склонность к вечернему хронотипу. Рекомендуется избегать яркого света после 21:00 и использовать blue-light фильтры.', tag: 'Сон' },
		{ title: 'BDNF — нейропластичность', desc: 'Ваш вариант Val66Met ассоциирован с умеренным снижением BDNF. Физическая активность и медитация помогают компенсировать этот эффект.', tag: 'Мозг' }
	];

	const recommendations = [
		'Магний глицинат — 400mg перед сном',
		'L-теанин — 200mg утром для фокуса',
		'Омега-3 DHA — 1000mg для нейропротекции',
		'Медитация — 10 мин ежедневно',
		'Blue-light фильтр после 21:00'
	];

	function getColor(v: number) { return v >= 70 ? '#00B894' : v >= 40 ? '#FFD93D' : '#FF6B6B'; }

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Нейро — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={10} opacity={0.35} />
	<header class="hub-header reveal">
		<span class="hub-icon">🧠</span>
		<div>
			<h1>Neuro <span class="text-tiffany">Dashboard</span></h1>
			<p>Нейрогеномика: стресс, сон, когнитивные функции и нейромедиаторы</p>
		</div>
		<div class="header-decoration">
			<AnimatedRings size={80} rings={3} />
		</div>
	</header>

	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Нейро-метрики</h2>
		<div class="metrics-grid">
			{#each metrics as m}
				<div class="metric-card">
					<span class="metric-icon">{m.icon}</span>
					<span class="metric-label">{m.label}</span>
					<div class="metric-ring" style="--pct: {m.value}; --color: {getColor(m.value)}">
						<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="none" stroke="rgba(10,186,181,0.08)" stroke-width="3"/><circle cx="18" cy="18" r="16" fill="none" stroke="{getColor(m.value)}" stroke-width="3" stroke-dasharray="{m.value} {100 - m.value}" stroke-dashoffset="25" stroke-linecap="round"/></svg>
						<span class="metric-val">{m.value}</span>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Генетические инсайты</h2>
		<div class="insights-list">
			{#each insights as ins}
				<div class="insight-row">
					<span class="insight-tag">{ins.tag}</span>
					<h3>{ins.title}</h3>
					<p>{ins.desc}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Рекомендации</h2>
		<ul class="rec-list">
			{#each recommendations as rec}
				<li class="rec-item">
					<span class="rec-dot"></span>
					{rec}
				</li>
			{/each}
		</ul>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; position: relative; }
	.hub-header { display: flex; align-items: center; gap: 16px; }
	.hub-icon { font-size: 2.4rem; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem,3vw,1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }
	.header-decoration { margin-left: auto; flex-shrink: 0; opacity: 0.7; }
	.text-tiffany { color: #0ABAB5; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }

	/* Metrics grid with rings */
	.metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 16px; }
	.metric-card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 12px; border-radius: 16px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.metric-icon { font-size: 1.4rem; }
	.metric-label { font-size: 0.78rem; font-weight: 600; color: #495057; text-align: center; }
	.metric-ring { position: relative; width: 64px; height: 64px; }
	.metric-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
	.metric-val { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.85rem; font-weight: 700; color: #1a1a2e; }

	/* Insights */
	.insights-list { display: flex; flex-direction: column; gap: 16px; }
	.insight-row { padding: 20px; border-radius: 14px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.insight-tag { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 0.7rem; font-weight: 700; background: rgba(10,186,181,0.08); color: #088F8A; margin-bottom: 8px; }
	.insight-row h3 { font-size: 0.95rem; font-weight: 700; color: #1a1a2e; margin-bottom: 6px; }
	.insight-row p { font-size: 0.85rem; color: #495057; line-height: 1.6; }

	/* Recommendations */
	.rec-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; }
	.rec-item { display: flex; align-items: center; gap: 12px; font-size: 0.9rem; color: #1a1a2e; padding: 12px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.rec-dot { width: 8px; height: 8px; border-radius: 50%; background: #0ABAB5; flex-shrink: 0; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } .metrics-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
