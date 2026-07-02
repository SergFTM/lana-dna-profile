<script lang="ts">
	import { onMount } from 'svelte';

	const experts = [
		{ name: 'Д-р Анна Петрова', spec: 'Нутригеномика', rating: 4.9, reviews: 127, avatar: '👩‍⚕️', price: '4 500 ₽', slots: ['10:00', '14:00', '16:30'] },
		{ name: 'Д-р Михаил Козлов', spec: 'Нейрогеномика', rating: 4.8, reviews: 94, avatar: '👨‍⚕️', price: '5 000 ₽', slots: ['11:00', '15:00'] },
		{ name: 'Д-р Елена Смирнова', spec: 'Дерматогенетика', rating: 4.9, reviews: 156, avatar: '👩‍⚕️', price: '4 800 ₽', slots: ['09:00', '13:00', '17:00'] },
		{ name: 'Д-р Сергей Иванов', spec: 'Иммуногеномика', rating: 4.7, reviews: 78, avatar: '👨‍⚕️', price: '4 500 ₽', slots: ['10:30', '14:30'] }
	];

	const upcomingBookings = [
		{ expert: 'Д-р Анна Петрова', date: '15 марта 2026', time: '14:00', type: 'Онлайн', status: 'confirmed' }
	];

	let selectedExpert = $state<number | null>(null);

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Запись — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<header class="hub-header reveal">
		<span class="hub-icon">📅</span>
		<div>
			<h1>Booking <span class="text-tiffany">Hub</span></h1>
			<p>Запись на консультацию к генетическому специалисту</p>
		</div>
	</header>

	{#if upcomingBookings.length > 0}
		<section class="card reveal" style="--delay: 80ms">
			<h2 class="card-heading">Ближайшие записи</h2>
			{#each upcomingBookings as b}
				<div class="booking-row">
					<div class="booking-info">
						<span class="booking-expert">{b.expert}</span>
						<span class="booking-meta">{b.date} в {b.time} · {b.type}</span>
					</div>
					<span class="booking-status">{b.status === 'confirmed' ? 'Подтверждено' : 'Ожидание'}</span>
				</div>
			{/each}
		</section>
	{/if}

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Выберите специалиста</h2>
		<div class="experts-grid">
			{#each experts as exp, i}
				<button
					class="expert-card"
					class:selected={selectedExpert === i}
					onclick={() => selectedExpert = selectedExpert === i ? null : i}
				>
					<span class="expert-avatar">{exp.avatar}</span>
					<div class="expert-info">
						<span class="expert-name">{exp.name}</span>
						<span class="expert-spec">{exp.spec}</span>
						<div class="expert-meta">
							<span class="expert-rating">★ {exp.rating}</span>
							<span class="expert-reviews">{exp.reviews} отзывов</span>
						</div>
					</div>
					<span class="expert-price">{exp.price}</span>
				</button>
			{/each}
		</div>
	</section>

	{#if selectedExpert !== null}
		<section class="card reveal" style="--delay: 240ms">
			<h2 class="card-heading">Доступные слоты — {experts[selectedExpert].name}</h2>
			<p class="card-desc">Сегодня, {new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</p>
			<div class="slots-grid">
				{#each experts[selectedExpert].slots as slot}
					<button class="slot-btn">{slot}</button>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; }
	.hub-header { display: flex; align-items: center; gap: 16px; }
	.hub-icon { font-size: 2.4rem; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem,3vw,1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }
	.text-tiffany { color: #0ABAB5; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }
	.card-desc { font-size: 0.88rem; color: #868E96; margin-bottom: 16px; }

	.booking-row { display: flex; align-items: center; justify-content: space-between; padding: 16px; border-radius: 14px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.booking-info { display: flex; flex-direction: column; gap: 4px; }
	.booking-expert { font-size: 0.92rem; font-weight: 600; color: #1a1a2e; }
	.booking-meta { font-size: 0.78rem; color: #868E96; }
	.booking-status { padding: 4px 14px; border-radius: 100px; font-size: 0.75rem; font-weight: 700; background: rgba(0,184,148,0.1); color: #00B894; }

	.experts-grid { display: flex; flex-direction: column; gap: 12px; }
	.expert-card { display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; background: rgba(255,255,255,0.5); border: 1.5px solid rgba(10,186,181,0.06); cursor: pointer; transition: all 0.25s ease; text-align: left; width: 100%; }
	.expert-card:hover { border-color: rgba(10,186,181,0.2); box-shadow: 0 4px 20px rgba(10,186,181,0.08); }
	.expert-card.selected { border-color: #0ABAB5; background: rgba(10,186,181,0.04); box-shadow: 0 4px 20px rgba(10,186,181,0.12); }
	.expert-avatar { font-size: 2rem; }
	.expert-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
	.expert-name { font-size: 0.92rem; font-weight: 700; color: #1a1a2e; }
	.expert-spec { font-size: 0.78rem; color: #088F8A; font-weight: 500; }
	.expert-meta { display: flex; gap: 12px; margin-top: 4px; }
	.expert-rating { font-size: 0.78rem; font-weight: 600; color: #FFD93D; }
	.expert-reviews { font-size: 0.75rem; color: #868E96; }
	.expert-price { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.88rem; font-weight: 700; color: #088F8A; white-space: nowrap; }

	.slots-grid { display: flex; gap: 10px; flex-wrap: wrap; }
	.slot-btn { padding: 10px 24px; border-radius: 100px; font-size: 0.88rem; font-weight: 600; color: #088F8A; background: rgba(10,186,181,0.06); border: 1.5px solid rgba(10,186,181,0.15); cursor: pointer; transition: all 0.25s ease; font-family: var(--font-mono, 'JetBrains Mono', monospace); }
	.slot-btn:hover { background: rgba(10,186,181,0.12); border-color: #0ABAB5; box-shadow: 0 2px 12px rgba(10,186,181,0.15); }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } }
</style>
