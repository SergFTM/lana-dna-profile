<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	const kits = [
		{ id: 'expert', name: 'Expert', icon: '🧬', desc: '50+ маркеров, все 6 модулей, консультация генетика, AI-куратор', price: '14 900 ₽', popular: true, color: 'linear-gradient(135deg, #0ABAB5, #089e9a)', features: ['Нутригеномика', 'Нейрогеномика', 'Дерматогенетика', 'Иммуногеномика', 'Anti-Age', 'Детокс', 'Консультация эксперта', 'AI-куратор навсегда'] },
		{ id: 'beauty', name: 'Beauty', icon: '✨', desc: 'Кожа, волосы, anti-age — персональная стратегия красоты', price: '8 900 ₽', popular: false, color: 'linear-gradient(135deg, #FF6B6B, #ee5a6a)', features: ['Коллаген и эластин', 'UV-чувствительность', 'Anti-age профиль', 'Персональный уход', 'Smart Shelf'] },
		{ id: 'baby', name: 'Baby', icon: '👶', desc: 'Генетический профиль ребёнка — питание, развитие, предрасположенности', price: '11 900 ₽', popular: false, color: 'linear-gradient(135deg, #FFD93D, #f0c830)', features: ['Пищевые чувствительности', 'Витамины и минералы', 'Развитие и когнитивика', 'Иммунная система', 'Рекомендации педиатру'] },
		{ id: 'immunity', name: 'Immunity', icon: '🛡️', desc: 'Иммунная защита, детокс, воспаление — щит для городской жизни', price: '9 900 ₽', popular: false, color: 'linear-gradient(135deg, #6C5CE7, #5b4bd5)', features: ['Врождённый иммунитет', 'Детоксификация', 'Воспалительные маркеры', 'Metropolis Guide', 'Витамины и микроэлементы'] }
	];

	let selectedKit = $state<string | null>(null);

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Продукты — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={8} opacity={0.25} />

	<header class="hub-header reveal">
		<div class="hub-label">THE COLLECTION</div>
		<h1>Выберите свой <span class="text-tiffany">КИТ</span></h1>
		<p>Точные инструменты для каждой биологической системы</p>
	</header>

	<div class="kits-grid">
		{#each kits as kit, i}
			<div
				class="kit-card reveal"
				class:selected={selectedKit === kit.id}
				class:popular={kit.popular}
				style="--delay: {80 + i * 80}ms"
				role="button"
				tabindex="0"
				onclick={() => selectedKit = selectedKit === kit.id ? null : kit.id}
			>
				{#if kit.popular}
					<span class="popular-badge">Популярный</span>
				{/if}
				<div class="kit-icon-wrap" style="background: {kit.color}">
					<span class="kit-icon">{kit.icon}</span>
				</div>
				<h2 class="kit-name">{kit.name}</h2>
				<p class="kit-desc">{kit.desc}</p>
				<div class="kit-price">{kit.price}</div>

				{#if selectedKit === kit.id}
					<ul class="kit-features">
						{#each kit.features as f}
							<li><span class="check">✓</span> {f}</li>
						{/each}
					</ul>
					<a href="/collection" class="btn-order">Заказать</a>
				{/if}
			</div>
		{/each}
	</div>

	<div class="upload-hint reveal" style="--delay: 400ms">
		<p>Уже есть данные из 23andMe или Ancestry?</p>
		<a href="/uplift" class="upload-link">Загрузить и переанализировать →</a>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 900px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 24px; position: relative; }
	.hub-label { font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #0ABAB5; }
	.hub-header { text-align: center; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.5rem,3vw,2rem); font-weight: 700; color: #1a1a2e; margin: 8px 0; }
	.hub-header p { color: #868E96; font-size: 0.92rem; }
	.text-tiffany { color: #0ABAB5; }

	.kits-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }

	.kit-card { padding: 28px 24px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1.5px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); text-align: center; cursor: pointer; transition: all 0.3s ease; position: relative; }
	.kit-card:hover { transform: translateY(-4px); border-color: rgba(10,186,181,0.2); box-shadow: 0 12px 40px rgba(10,186,181,0.1); }
	.kit-card.selected { border-color: #0ABAB5; box-shadow: 0 8px 32px rgba(10,186,181,0.15); }
	.kit-card.popular { border-color: rgba(10,186,181,0.25); }

	.popular-badge { position: absolute; top: -10px; left: 50%; transform: translateX(-50%); padding: 4px 14px; border-radius: 100px; font-size: 0.7rem; font-weight: 800; background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; white-space: nowrap; }

	.kit-icon-wrap { width: 64px; height: 64px; border-radius: 18px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
	.kit-icon { font-size: 2rem; filter: brightness(0) invert(1); }
	.kit-name { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 6px; }
	.kit-desc { font-size: 0.8rem; color: #868E96; line-height: 1.5; margin-bottom: 12px; }
	.kit-price { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 1.2rem; font-weight: 700; color: #088F8A; }

	.kit-features { list-style: none; padding: 0; margin: 16px 0; text-align: left; display: flex; flex-direction: column; gap: 6px; animation: slide-up 0.3s ease; }
	.kit-features li { font-size: 0.8rem; color: #495057; display: flex; align-items: center; gap: 6px; }
	.check { color: #0ABAB5; font-weight: 700; }

	.btn-order { display: block; padding: 12px; border-radius: 100px; font-size: 0.88rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); text-decoration: none; text-align: center; margin-top: 8px; transition: all 0.25s; }
	.btn-order:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(10,186,181,0.3); }

	@keyframes slide-up { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

	.upload-hint { text-align: center; padding: 24px; border-radius: 16px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.upload-hint p { font-size: 0.88rem; color: #495057; margin-bottom: 8px; }
	.upload-link { font-size: 0.88rem; font-weight: 600; color: #0ABAB5; text-decoration: none; }
	.upload-link:hover { text-decoration: underline; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .kits-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
