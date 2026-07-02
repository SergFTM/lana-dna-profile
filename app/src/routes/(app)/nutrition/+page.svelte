<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import DNADivider from '$lib/components/dna/DNADivider.svelte';

	const categories = [
		{ label: 'Углеводы', value: 72, icon: '🍞', note: 'Нормальный метаболизм глюкозы' },
		{ label: 'Жиры', value: 45, icon: '🥑', note: 'Повышенная чувствительность к насыщенным жирам' },
		{ label: 'Белки', value: 88, icon: '🥩', note: 'Хороший аминокислотный профиль' },
		{ label: 'Клетчатка', value: 60, icon: '🥬', note: 'Рекомендовано увеличить потребление' },
		{ label: 'Кофеин', value: 35, icon: '☕', note: 'Медленный метаболизм — ограничить после 14:00' },
		{ label: 'Лактоза', value: 20, icon: '🥛', note: 'Непереносимость — рассмотреть альтернативы' }
	];

	const vitamins = [
		{ name: 'Витамин D', status: 'low', note: 'Генетически сниженное усвоение' },
		{ name: 'Витамин B12', status: 'ok', note: 'Нормальное усвоение' },
		{ name: 'Фолиевая кислота', status: 'warning', note: 'Вариант MTHFR — метилфолат предпочтителен' },
		{ name: 'Железо', status: 'ok', note: 'Стабильный уровень усвоения' },
		{ name: 'Омега-3', status: 'low', note: 'Рекомендован приём EPA/DHA' }
	];

	const meals = [
		{ time: '08:00', title: 'Завтрак', items: 'Овсянка + ягоды + орехи', cal: 420 },
		{ time: '12:30', title: 'Обед', items: 'Лосось + киноа + овощи', cal: 650 },
		{ time: '16:00', title: 'Перекус', items: 'Авокадо тост + яйцо', cal: 280 },
		{ time: '19:00', title: 'Ужин', items: 'Индейка + батат + салат', cal: 520 }
	];

	function getColor(v: number) {
		if (v >= 70) return '#00B894';
		if (v >= 40) return '#FFD93D';
		return '#FF6B6B';
	}

	function getStatusColor(s: string) {
		if (s === 'ok') return '#00B894';
		if (s === 'warning') return '#FFD93D';
		return '#FF6B6B';
	}

	function getStatusLabel(s: string) {
		if (s === 'ok') return 'Норма';
		if (s === 'warning') return 'Внимание';
		return 'Низкий';
	}

	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } },
			{ threshold: 0.1 }
		);
		document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<svelte:head><title>Питание — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={8} opacity={0.3} />
	<header class="hub-header reveal">
		<span class="hub-icon">🥗</span>
		<div>
			<h1>NutriGenomics <span class="text-tiffany">Hub</span></h1>
			<p>Персональные рекомендации по питанию на основе вашего ДНК профиля</p>
		</div>
	</header>

	<!-- Macro scores -->
	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Макронутриенты и чувствительность</h2>
		<div class="macro-grid">
			{#each categories as cat}
				<div class="macro-item">
					<div class="macro-top">
						<span class="macro-icon">{cat.icon}</span>
						<span class="macro-label">{cat.label}</span>
						<span class="macro-value" style="color: {getColor(cat.value)}">{cat.value}%</span>
					</div>
					<div class="bar"><div class="bar-fill" style="width:{cat.value}%; background:{getColor(cat.value)}"></div></div>
					<p class="macro-note">{cat.note}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Vitamins -->
	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Витамины и микроэлементы</h2>
		<div class="vitamins-list">
			{#each vitamins as v}
				<div class="vitamin-row">
					<div class="vitamin-info">
						<span class="vitamin-name">{v.name}</span>
						<span class="vitamin-note">{v.note}</span>
					</div>
					<span class="vitamin-badge" style="background: {getStatusColor(v.status)}20; color: {getStatusColor(v.status)}">{getStatusLabel(v.status)}</span>
				</div>
			{/each}
		</div>
	</section>

	<!-- Meal plan -->
	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Примерный план питания</h2>
		<div class="meals-list">
			{#each meals as m}
				<div class="meal-row">
					<span class="meal-time">{m.time}</span>
					<div class="meal-info">
						<span class="meal-title">{m.title}</span>
						<span class="meal-items">{m.items}</span>
					</div>
					<span class="meal-cal">{m.cal} kcal</span>
				</div>
			{/each}
		</div>
		<div class="meal-total">
			<span>Итого:</span>
			<span class="meal-total-val">{meals.reduce((s, m) => s + m.cal, 0)} kcal</span>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; position: relative; }
	.hub-header { display: flex; align-items: center; gap: 16px; padding: 8px 0; }
	.hub-icon { font-size: 2.4rem; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem, 3vw, 1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }
	.text-tiffany { color: #0ABAB5; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }

	/* Macro */
	.macro-grid { display: flex; flex-direction: column; gap: 18px; }
	.macro-item { display: flex; flex-direction: column; gap: 6px; }
	.macro-top { display: flex; align-items: center; gap: 8px; }
	.macro-icon { font-size: 1.2rem; }
	.macro-label { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; flex: 1; }
	.macro-value { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-weight: 700; font-size: 0.85rem; }
	.bar { height: 6px; background: rgba(10,186,181,0.06); border-radius: 100px; overflow: hidden; }
	.bar-fill { height: 100%; border-radius: 100px; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
	.macro-note { font-size: 0.78rem; color: #868E96; }

	/* Vitamins */
	.vitamins-list { display: flex; flex-direction: column; gap: 12px; }
	.vitamin-row { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.vitamin-info { display: flex; flex-direction: column; gap: 2px; }
	.vitamin-name { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.vitamin-note { font-size: 0.78rem; color: #868E96; }
	.vitamin-badge { padding: 4px 12px; border-radius: 100px; font-size: 0.75rem; font-weight: 700; }

	/* Meals */
	.meals-list { display: flex; flex-direction: column; gap: 12px; }
	.meal-row { display: flex; align-items: center; gap: 16px; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.meal-time { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.82rem; font-weight: 600; color: #088F8A; min-width: 50px; }
	.meal-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
	.meal-title { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.meal-items { font-size: 0.78rem; color: #868E96; }
	.meal-cal { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.82rem; font-weight: 600; color: #495057; }
	.meal-total { display: flex; justify-content: space-between; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(10,186,181,0.08); font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.meal-total-val { font-family: var(--font-mono, 'JetBrains Mono', monospace); color: #088F8A; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } }
</style>
