<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import DNADivider from '$lib/components/dna/DNADivider.svelte';
	import MicroscopeView from '$lib/components/dna/MicroscopeView.svelte';

	const pillars = [
		{ icon: '🧬', title: 'Нутригеномика', desc: 'Как ваши гены влияют на усвоение витаминов, минералов и макронутриентов. Персональное питание на основе ДНК.', markers: ['MTHFR', 'FTO', 'MCM6', 'VDR'] },
		{ icon: '🧠', title: 'Нейрогеномика', desc: 'Генетические факторы когнитивных функций, стрессоустойчивости и качества сна.', markers: ['COMT', 'BDNF', 'DRD2', '5-HTTLPR'] },
		{ icon: '✨', title: 'Дерматогенетика', desc: 'Генетика кожи, коллагена, UV-чувствительности и процессов старения.', markers: ['COL1A1', 'MMP1', 'MC1R', 'AQP3'] },
		{ icon: '🛡️', title: 'Иммуногеномика', desc: 'Врождённый иммунитет, воспалительные реакции и детоксификация.', markers: ['IL-6', 'TNF-α', 'HLA', 'GST'] },
		{ icon: '⏳', title: 'Anti-Age', desc: 'Теломеры, оксидативный стресс и генетические часы старения.', markers: ['TERT', 'SOD2', 'CAT', 'FOXO3'] },
		{ icon: '🧪', title: 'Детокс', desc: 'Способность организма к выведению токсинов и метаболизм ксенобиотиков.', markers: ['CYP1A2', 'NAT2', 'GSTM1', 'UGT1A1'] }
	];

	const publications = [
		{ journal: 'Nature Genetics', title: 'Genome-wide association studies and nutrient intake', year: '2023' },
		{ journal: 'The Lancet', title: 'Pharmacogenomics in precision medicine', year: '2023' },
		{ journal: 'Cell', title: 'Epigenetic regulation of immune response genes', year: '2022' },
		{ journal: 'Science', title: 'CRISPR-based diagnostics for genetic variants', year: '2024' }
	];

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Наука — LANA DNA Profile</title></svelte:head>

<div class="page">
	<FloatingMolecules count={10} opacity={0.2} />

	<header class="hero reveal">
		<div class="hero-row">
			<div class="hero-text">
				<div class="hero-label">THE SCIENCE</div>
				<h1>Наука за <span class="text-tiffany">LANA DNA</span></h1>
				<p>Мы используем передовые исследования в области геномики для создания персонализированных рекомендаций</p>
			</div>
			<div class="hero-visual">
				<MicroscopeView size={180} />
			</div>
		</div>
	</header>

	<DNADivider variant="helix" />

	<!-- Pillars -->
	<section class="pillars-section">
		<h2 class="section-title reveal">6 модулей анализа</h2>
		<div class="pillars-grid">
			{#each pillars as pillar, i}
				<div class="pillar-card reveal" style="--delay: {80 + i * 80}ms">
					<span class="pillar-icon">{pillar.icon}</span>
					<h3>{pillar.title}</h3>
					<p>{pillar.desc}</p>
					<div class="marker-list">
						{#each pillar.markers as marker}
							<span class="marker-tag">{marker}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<DNADivider variant="wave" />

	<!-- Publications -->
	<section class="pubs-section reveal" style="--delay: 100ms">
		<h2 class="section-title">Научная база</h2>
		<p class="pubs-subtitle">Наши алгоритмы основаны на рецензируемых публикациях ведущих журналов</p>
		<div class="pubs-list">
			{#each publications as pub, i}
				<div class="pub-card reveal" style="--delay: {160 + i * 60}ms">
					<span class="pub-journal">{pub.journal}</span>
					<p class="pub-title">{pub.title}</p>
					<span class="pub-year">{pub.year}</span>
				</div>
			{/each}
		</div>
	</section>

	<!-- Methodology -->
	<section class="method-section reveal" style="--delay: 200ms">
		<h2 class="section-title">Наша методология</h2>
		<div class="method-grid">
			<div class="method-card">
				<div class="method-num">1</div>
				<h3>Сбор данных</h3>
				<p>NGS-секвенирование целевых регионов генома с покрытием >30x</p>
			</div>
			<div class="method-card">
				<div class="method-num">2</div>
				<h3>Биоинформатика</h3>
				<p>Анализ вариантов с помощью проприетарных алгоритмов и баз GWAS</p>
			</div>
			<div class="method-card">
				<div class="method-num">3</div>
				<h3>AI-интерпретация</h3>
				<p>Машинное обучение преобразует генетические данные в персональные рекомендации</p>
			</div>
			<div class="method-card">
				<div class="method-num">4</div>
				<h3>Экспертная верификация</h3>
				<p>Каждый отчёт проверяется сертифицированным генетиком</p>
			</div>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.page { max-width: 860px; margin: 0 auto; padding: 32px 20px 64px; position: relative; display: flex; flex-direction: column; gap: 32px; }

	.hero-row { display: flex; align-items: center; gap: 24px; }
	.hero-text { flex: 1; }
	.hero-label { font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #0ABAB5; }
	.hero-text h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; color: #1a1a2e; margin: 8px 0; }
	.hero-text p { color: #868E96; font-size: 0.92rem; line-height: 1.6; }
	.hero-visual { flex-shrink: 0; }
	.text-tiffany { color: #0ABAB5; }

	.section-title { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.3rem; font-weight: 700; color: #1a1a2e; text-align: center; margin-bottom: 24px; }

	/* Pillars */
	.pillars-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
	.pillar-card { padding: 24px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); transition: transform 0.3s; }
	.pillar-card:hover { transform: translateY(-4px); }
	.pillar-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
	.pillar-card h3 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 6px; }
	.pillar-card p { font-size: 0.82rem; color: #868E96; line-height: 1.5; margin-bottom: 12px; }
	.marker-list { display: flex; flex-wrap: wrap; gap: 6px; }
	.marker-tag { padding: 3px 10px; border-radius: 6px; font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.7rem; font-weight: 700; color: #088F8A; background: rgba(10,186,181,0.08); }

	/* Publications */
	.pubs-subtitle { text-align: center; color: #868E96; font-size: 0.88rem; margin-top: -16px; margin-bottom: 20px; }
	.pubs-list { display: flex; flex-direction: column; gap: 10px; }
	.pub-card { display: flex; align-items: center; gap: 16px; padding: 16px 20px; border-radius: 14px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.06); backdrop-filter: blur(16px); }
	.pub-journal { font-size: 0.72rem; font-weight: 800; color: #0ABAB5; text-transform: uppercase; letter-spacing: 0.3px; min-width: 120px; }
	.pub-title { flex: 1; font-size: 0.85rem; color: #495057; }
	.pub-year { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.78rem; color: #868E96; }

	/* Methodology */
	.method-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
	.method-card { padding: 24px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); text-align: center; }
	.method-num { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; font-weight: 800; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; }
	.method-card h3 { font-size: 0.92rem; font-weight: 700; color: #1a1a2e; margin-bottom: 6px; }
	.method-card p { font-size: 0.8rem; color: #868E96; line-height: 1.5; }

	@media (max-width: 580px) { .hero-row { flex-direction: column; text-align: center; } .hero-visual { order: -1; } .pub-card { flex-direction: column; align-items: flex-start; gap: 4px; } .pub-journal { min-width: auto; } }
</style>
