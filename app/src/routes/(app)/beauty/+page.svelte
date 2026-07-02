<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import MicroscopeView from '$lib/components/dna/MicroscopeView.svelte';

	const skinMetrics = [
		{ label: 'Коллаген', value: 55, icon: '✨', note: 'Ускоренное разрушение коллагена — поддержка витамином С' },
		{ label: 'Антиоксиданты', value: 78, icon: '🫐', note: 'Хороший уровень защиты от свободных радикалов' },
		{ label: 'Увлажнение', value: 42, icon: '💧', note: 'Генетически сниженный барьер — увлажняющий уход обязателен' },
		{ label: 'UV-защита', value: 35, icon: '☀️', note: 'Повышенная чувствительность к УФ — SPF 50+ ежедневно' },
		{ label: 'Воспаление', value: 60, icon: '🔥', note: 'Умеренная склонность к воспалительным реакциям' },
		{ label: 'Anti-age', value: 68, icon: '🧬', note: 'Теломеры в норме, профилактика рекомендована' }
	];

	const routine = [
		{ step: 'Утро', items: ['Мягкое очищение (pH 5.5)', 'Витамин С серум 15%', 'Увлажняющий крем с гиалуроновой кислотой', 'SPF 50+ (обязательно!)'] },
		{ step: 'Вечер', items: ['Двойное очищение', 'Ретинол 0.3% (через день)', 'Пептидная сыворотка', 'Ночной крем с церамидами'] }
	];

	const supplements = [
		{ name: 'Витамин С', dose: '1000mg', reason: 'Синтез коллагена' },
		{ name: 'Коллаген пептиды', dose: '10g', reason: 'Поддержка кожи' },
		{ name: 'Гиалуроновая кислота', dose: '200mg', reason: 'Увлажнение изнутри' },
		{ name: 'Цинк', dose: '15mg', reason: 'Противовоспалительный эффект' }
	];

	function getColor(v: number) { return v >= 70 ? '#00B894' : v >= 40 ? '#FFD93D' : '#FF6B6B'; }

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Бьюти — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={8} opacity={0.25} />
	<header class="hub-header reveal">
		<span class="hub-icon">✨</span>
		<div>
			<h1>Beauty <span class="text-tiffany">Strategist</span></h1>
			<p>Персональная стратегия ухода за кожей на основе генетики</p>
		</div>
		<div class="header-decoration">
			<MicroscopeView size={80} />
		</div>
	</header>

	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Кожный профиль</h2>
		<div class="skin-grid">
			{#each skinMetrics as m}
				<div class="skin-item">
					<div class="skin-top"><span>{m.icon}</span><span class="skin-label">{m.label}</span><span class="skin-val" style="color:{getColor(m.value)}">{m.value}%</span></div>
					<div class="bar"><div class="bar-fill" style="width:{m.value}%; background:{getColor(m.value)}"></div></div>
					<p class="skin-note">{m.note}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Персональный уход</h2>
		<div class="routine-grid">
			{#each routine as r}
				<div class="routine-card">
					<h3 class="routine-title">{r.step}</h3>
					<ol class="routine-steps">
						{#each r.items as item, i}
							<li><span class="step-num">{i + 1}</span>{item}</li>
						{/each}
					</ol>
				</div>
			{/each}
		</div>
	</section>

	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Нутрицевтики для кожи</h2>
		<div class="supps-list">
			{#each supplements as s}
				<div class="supp-row">
					<div class="supp-info"><span class="supp-name">{s.name}</span><span class="supp-reason">{s.reason}</span></div>
					<span class="supp-dose">{s.dose}</span>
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

	.skin-grid { display: flex; flex-direction: column; gap: 18px; }
	.skin-item { display: flex; flex-direction: column; gap: 6px; }
	.skin-top { display: flex; align-items: center; gap: 8px; }
	.skin-label { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; flex: 1; }
	.skin-val { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-weight: 700; font-size: 0.85rem; }
	.bar { height: 6px; background: rgba(10,186,181,0.06); border-radius: 100px; overflow: hidden; }
	.bar-fill { height: 100%; border-radius: 100px; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
	.skin-note { font-size: 0.78rem; color: #868E96; }

	.routine-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
	.routine-card { padding: 20px; border-radius: 16px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.routine-title { font-size: 0.95rem; font-weight: 700; color: #088F8A; margin-bottom: 12px; }
	.routine-steps { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 10px; }
	.routine-steps li { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #1a1a2e; }
	.step-num { width: 22px; height: 22px; border-radius: 50%; background: rgba(10,186,181,0.08); color: #088F8A; font-size: 0.72rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

	.supps-list { display: flex; flex-direction: column; gap: 12px; }
	.supp-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.supp-info { display: flex; flex-direction: column; gap: 2px; }
	.supp-name { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.supp-reason { font-size: 0.78rem; color: #868E96; }
	.supp-dose { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.85rem; font-weight: 700; color: #088F8A; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } .routine-grid { grid-template-columns: 1fr; } }
</style>
