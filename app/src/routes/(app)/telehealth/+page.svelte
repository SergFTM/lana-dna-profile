<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	let callActive = $state(false);

	const doctor = { name: 'Д-р Елена Смирнова', spec: 'ДНК-Телездоровье', status: 'Готова к консультации' };

	const geneticFeed = [
		{ gene: 'VDR', note: 'Рецептор Витамина D: эффективность снижена на 40%', tag: 'Протокол: Добавка D3+K2, солнце 15 мин/день', color: '#FFD93D' },
		{ gene: 'CYP1A2', note: 'Метаболизм кофеина: медленный', tag: 'Первая чашка до 10:00, макс 1 в день', color: '#FF6B6B' },
		{ gene: 'MTHFR', note: 'Фолатный цикл: вариант C677T', tag: 'Метилфолат вместо фолиевой кислоты', color: '#6C5CE7' }
	];

	let searchQuery = $state('');

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Телемедицина — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={6} opacity={0.2} />

	<header class="hub-header reveal">
		<a href="/dashboard" class="back-link">← Назад</a>
		<div>
			<h1>DNA-Telehealth <span class="text-tiffany">Cabinet</span></h1>
			<p>Видеоконсультация с генетическим специалистом</p>
		</div>
	</header>

	<div class="tele-layout">
		<!-- Video area -->
		<div class="video-section reveal" style="--delay: 80ms">
			<div class="video-placeholder" class:active={callActive}>
				{#if callActive}
					<div class="video-active">
						<span class="video-emoji">👩‍⚕️</span>
						<p>Консультация идёт...</p>
						<div class="call-timer">02:34</div>
					</div>
				{:else}
					<div class="video-idle">
						<span class="video-emoji">🎥</span>
						<h3>{doctor.name}</h3>
						<p class="doctor-spec">{doctor.spec}</p>
						<p class="doctor-status">{doctor.status}</p>
						<button class="btn-start" onclick={() => callActive = true}>▶ Начать консультацию</button>
					</div>
				{/if}
			</div>
			{#if callActive}
				<div class="call-controls">
					<button class="ctrl-btn">🎙️</button>
					<button class="ctrl-btn">📷</button>
					<button class="ctrl-btn ctrl-end" onclick={() => callActive = false}>📞</button>
				</div>
			{/if}
		</div>

		<!-- Genetic Live Feed -->
		<aside class="feed-section reveal" style="--delay: 160ms">
			<h2 class="feed-title">🧬 Genetic Live Feed</h2>
			<p class="feed-desc">Данные генома в реальном времени</p>

			<input type="text" class="feed-search" placeholder="Поиск гена, маркера, рекомендации..." bind:value={searchQuery} />

			<div class="feed-list">
				{#each geneticFeed.filter(g => !searchQuery || g.gene.toLowerCase().includes(searchQuery.toLowerCase()) || g.note.toLowerCase().includes(searchQuery.toLowerCase())) as item}
					<div class="feed-card">
						<div class="feed-header">
							<span class="feed-gene" style="color: {item.color}">{item.gene}</span>
							<span class="feed-dot" style="background: {item.color}"></span>
						</div>
						<p class="feed-note">{item.note}</p>
						<div class="feed-tag">
							<span class="tag-icon">💊</span>
							<span>{item.tag}</span>
						</div>
					</div>
				{/each}
			</div>
		</aside>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 1100px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; position: relative; }
	.hub-header { display: flex; flex-direction: column; gap: 8px; }
	.back-link { font-size: 0.85rem; color: #868E96; text-decoration: none; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.5rem; font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; }
	.text-tiffany { color: #0ABAB5; }

	.tele-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; }

	/* Video */
	.video-section { display: flex; flex-direction: column; gap: 12px; }
	.video-placeholder { aspect-ratio: 16/10; border-radius: 20px; background: linear-gradient(135deg, #f0fffe, #eef6ff); border: 1px solid rgba(10,186,181,0.1); display: flex; align-items: center; justify-content: center; overflow: hidden; }
	.video-placeholder.active { background: linear-gradient(135deg, #1a1a2e, #2d2d4e); }

	.video-idle, .video-active { text-align: center; padding: 32px; }
	.video-emoji { font-size: 4rem; display: block; margin-bottom: 16px; }
	.video-idle h3 { font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
	.doctor-spec { font-size: 0.82rem; color: #0ABAB5; font-weight: 600; margin-bottom: 4px; }
	.doctor-status { font-size: 0.8rem; color: #868E96; margin-bottom: 20px; }
	.btn-start { padding: 14px 36px; border-radius: 100px; font-size: 0.95rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); border: none; cursor: pointer; box-shadow: 0 4px 16px rgba(10,186,181,0.3); transition: all 0.25s; }
	.btn-start:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(10,186,181,0.4); }

	.video-active { color: #fff; }
	.video-active p { color: rgba(255,255,255,0.6); font-size: 0.9rem; margin-bottom: 8px; }
	.call-timer { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 1.5rem; font-weight: 700; color: #0ABAB5; }

	.call-controls { display: flex; justify-content: center; gap: 12px; }
	.ctrl-btn { width: 48px; height: 48px; border-radius: 50%; border: 1px solid rgba(10,186,181,0.15); background: rgba(255,255,255,0.7); font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
	.ctrl-btn:hover { background: rgba(10,186,181,0.1); }
	.ctrl-end { background: rgba(255,107,107,0.1); border-color: rgba(255,107,107,0.2); }
	.ctrl-end:hover { background: rgba(255,107,107,0.2); }

	/* Feed */
	.feed-section { display: flex; flex-direction: column; gap: 12px; }
	.feed-title { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1rem; font-weight: 700; color: #1a1a2e; }
	.feed-desc { font-size: 0.78rem; color: #868E96; }
	.feed-search { padding: 10px 14px; border-radius: 12px; border: 1px solid rgba(10,186,181,0.12); font-size: 0.85rem; background: rgba(255,255,255,0.6); outline: none; }
	.feed-search:focus { border-color: #0ABAB5; }

	.feed-list { display: flex; flex-direction: column; gap: 12px; }
	.feed-card { padding: 16px; border-radius: 14px; background: rgba(255,255,255,0.6); border: 1px solid rgba(10,186,181,0.06); }
	.feed-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
	.feed-gene { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.9rem; font-weight: 800; }
	.feed-dot { width: 8px; height: 8px; border-radius: 50%; }
	.feed-note { font-size: 0.82rem; color: #495057; line-height: 1.5; margin-bottom: 10px; }
	.feed-tag { display: flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 10px; background: rgba(10,186,181,0.04); font-size: 0.78rem; color: #088F8A; }
	.tag-icon { font-size: 0.9rem; }

	@media (max-width: 768px) {
		.tele-layout { grid-template-columns: 1fr; }
	}
	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } }
</style>
