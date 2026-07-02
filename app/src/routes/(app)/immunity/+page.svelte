<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import AnimatedRings from '$lib/components/dna/AnimatedRings.svelte';

	const immuneMarkers = [
		{ label: 'Врождённый иммунитет', value: 74, icon: '🛡️' },
		{ label: 'Адаптивный иммунитет', value: 62, icon: '🔄' },
		{ label: 'Воспалительный ответ', value: 48, icon: '🔥' },
		{ label: 'Аутоиммунный риск', value: 30, icon: '⚠️' },
		{ label: 'Антиоксидантная защита', value: 81, icon: '🫐' }
	];

	const risks = [
		{ title: 'IL-6 — повышенный воспалительный ответ', level: 'medium', desc: 'Ваш вариант гена IL-6 ассоциирован с усиленной воспалительной реакцией. Рекомендуются противовоспалительные продукты.' },
		{ title: 'HLA — чувствительность к глютену', level: 'low', desc: 'Обнаружен вариант HLA-DQ2. Не означает целиакию, но рекомендуется внимание к реакции на глютен.' },
		{ title: 'TNF-α — нормальная регуляция', level: 'ok', desc: 'Активность TNF-α в пределах нормы. Продолжайте поддерживать баланс через питание и сон.' }
	];

	const recommendations = [
		{ cat: 'Питание', items: ['Куркума + чёрный перец ежедневно', 'Ферментированные продукты (кефир, квашеная капуста)', 'Омега-3 из жирной рыбы 3 раза в неделю'] },
		{ cat: 'Добавки', items: ['Витамин D3 — 2000 IU ежедневно', 'Цинк — 15mg', 'Пробиотики (Lactobacillus + Bifidobacterium)'] },
		{ cat: 'Образ жизни', items: ['Сон 7-8 часов', 'Умеренная физическая активность', 'Управление стрессом (медитация, прогулки)'] }
	];

	function getColor(v: number) { return v >= 70 ? '#00B894' : v >= 40 ? '#FFD93D' : '#FF6B6B'; }
	function getLevelColor(l: string) { return l === 'ok' ? '#00B894' : l === 'medium' ? '#FFD93D' : '#FF6B6B'; }
	function getLevelLabel(l: string) { return l === 'ok' ? 'Норма' : l === 'medium' ? 'Средний' : 'Низкий'; }

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Иммунитет — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={10} opacity={0.3} />
	<header class="hub-header reveal">
		<span class="hub-icon">🛡️</span>
		<div>
			<h1>Immunity <span class="text-tiffany">Guardian</span></h1>
			<p>Иммуногеномика: генетические особенности иммунной системы</p>
		</div>
		<div class="header-decoration">
			<AnimatedRings size={70} rings={4} colors={['rgba(10,186,181,0.25)', 'rgba(255,217,61,0.2)', 'rgba(108,92,231,0.15)', 'rgba(255,107,107,0.12)']} />
		</div>
	</header>

	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Иммунные маркеры</h2>
		<div class="markers-grid">
			{#each immuneMarkers as m}
				<div class="marker-card">
					<span class="marker-icon">{m.icon}</span>
					<span class="marker-label">{m.label}</span>
					<div class="marker-bar"><div class="marker-fill" style="width:{m.value}%; background:{getColor(m.value)}"></div></div>
					<span class="marker-val" style="color:{getColor(m.value)}">{m.value}%</span>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Генетические риски</h2>
		<div class="risks-list">
			{#each risks as r}
				<div class="risk-row">
					<div class="risk-header">
						<h3>{r.title}</h3>
						<span class="risk-badge" style="background:{getLevelColor(r.level)}20; color:{getLevelColor(r.level)}">{getLevelLabel(r.level)}</span>
					</div>
					<p>{r.desc}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Рекомендации</h2>
		<div class="rec-cats">
			{#each recommendations as rec}
				<div class="rec-cat">
					<h3 class="rec-cat-title">{rec.cat}</h3>
					<ul>
						{#each rec.items as item}
							<li><span class="rec-dot"></span>{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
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

	.markers-grid { display: flex; flex-direction: column; gap: 16px; }
	.marker-card { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.marker-icon { font-size: 1.3rem; }
	.marker-label { font-size: 0.88rem; font-weight: 600; color: #1a1a2e; min-width: 160px; }
	.marker-bar { flex: 1; height: 6px; background: rgba(10,186,181,0.06); border-radius: 100px; overflow: hidden; }
	.marker-fill { height: 100%; border-radius: 100px; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
	.marker-val { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-weight: 700; font-size: 0.82rem; min-width: 40px; text-align: right; }

	.risks-list { display: flex; flex-direction: column; gap: 14px; }
	.risk-row { padding: 18px 20px; border-radius: 14px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.risk-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; gap: 12px; }
	.risk-row h3 { font-size: 0.9rem; font-weight: 700; color: #1a1a2e; }
	.risk-badge { padding: 3px 10px; border-radius: 100px; font-size: 0.72rem; font-weight: 700; }
	.risk-row p { font-size: 0.85rem; color: #495057; line-height: 1.6; }

	.rec-cats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
	.rec-cat { padding: 20px; border-radius: 14px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.rec-cat-title { font-size: 0.9rem; font-weight: 700; color: #088F8A; margin-bottom: 12px; }
	.rec-cat ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 8px; }
	.rec-cat li { display: flex; align-items: flex-start; gap: 10px; font-size: 0.85rem; color: #1a1a2e; line-height: 1.5; }
	.rec-dot { width: 6px; height: 6px; border-radius: 50%; background: #0ABAB5; flex-shrink: 0; margin-top: 6px; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } .marker-label { min-width: auto; } }
</style>
