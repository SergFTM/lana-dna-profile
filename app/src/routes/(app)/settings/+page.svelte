<script lang="ts">
	import { onMount } from 'svelte';
	let { data } = $props();

	let theme = $state(data.user.theme ?? 'light');
	let locale = $state(data.user.locale ?? 'ru');
	let notifications = $state(true);
	let marketing = $state(false);

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Настройки — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<header class="hub-header reveal">
		<span class="hub-icon">⚙️</span>
		<div>
			<h1>Настройки</h1>
			<p>Управление аккаунтом и предпочтениями</p>
		</div>
	</header>

	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Внешний вид</h2>
		<div class="setting-row">
			<div class="setting-info"><span class="setting-label">Тема</span><span class="setting-desc">Светлая или тёмная тема интерфейса</span></div>
			<div class="toggle-group">
				<button class="toggle-btn" class:active={theme === 'light'} onclick={() => theme = 'light'}>Светлая</button>
				<button class="toggle-btn" class:active={theme === 'dark'} onclick={() => theme = 'dark'}>Тёмная</button>
			</div>
		</div>
		<div class="setting-row">
			<div class="setting-info"><span class="setting-label">Язык</span><span class="setting-desc">Язык интерфейса</span></div>
			<div class="toggle-group">
				<button class="toggle-btn" class:active={locale === 'ru'} onclick={() => locale = 'ru'}>Русский</button>
				<button class="toggle-btn" class:active={locale === 'en'} onclick={() => locale = 'en'}>English</button>
			</div>
		</div>
	</section>

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Уведомления</h2>
		<div class="setting-row">
			<div class="setting-info"><span class="setting-label">Статус набора</span><span class="setting-desc">Уведомления об изменении статуса ДНК набора</span></div>
			<label class="switch"><input type="checkbox" bind:checked={notifications} /><span class="slider"></span></label>
		</div>
		<div class="setting-row">
			<div class="setting-info"><span class="setting-label">Маркетинг</span><span class="setting-desc">Новости, советы и специальные предложения</span></div>
			<label class="switch"><input type="checkbox" bind:checked={marketing} /><span class="slider"></span></label>
		</div>
	</section>

	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Согласия и данные</h2>
		<div class="consents-list">
			<div class="consent-row">
				<span class="consent-label">Обработка генетических данных</span>
				<span class="consent-status granted">Согласие дано</span>
			</div>
			<div class="consent-row">
				<span class="consent-label">Хранение биоматериала</span>
				<span class="consent-status granted">Согласие дано</span>
			</div>
			<div class="consent-row">
				<span class="consent-label">Передача данных третьим лицам</span>
				<span class="consent-status denied">Отклонено</span>
			</div>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; }
	.hub-header { display: flex; align-items: center; gap: 16px; }
	.hub-icon { font-size: 2.4rem; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem,3vw,1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }

	.setting-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 0; border-bottom: 1px solid rgba(10,186,181,0.06); }
	.setting-row:last-child { border-bottom: none; }
	.setting-info { display: flex; flex-direction: column; gap: 2px; }
	.setting-label { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.setting-desc { font-size: 0.78rem; color: #868E96; }

	.toggle-group { display: flex; border-radius: 10px; overflow: hidden; border: 1px solid rgba(10,186,181,0.12); }
	.toggle-btn { padding: 8px 16px; font-size: 0.82rem; font-weight: 600; color: #868E96; background: transparent; border: none; cursor: pointer; transition: all 0.2s ease; }
	.toggle-btn.active { background: rgba(10,186,181,0.1); color: #088F8A; }

	/* Switch */
	.switch { position: relative; width: 48px; height: 26px; flex-shrink: 0; }
	.switch input { opacity: 0; width: 0; height: 0; }
	.slider { position: absolute; inset: 0; background: #CED4DA; border-radius: 26px; cursor: pointer; transition: background 0.25s ease; }
	.slider::before { content: ''; position: absolute; width: 20px; height: 20px; left: 3px; top: 3px; background: #fff; border-radius: 50%; transition: transform 0.25s ease; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
	.switch input:checked + .slider { background: #0ABAB5; }
	.switch input:checked + .slider::before { transform: translateX(22px); }

	/* Consents */
	.consents-list { display: flex; flex-direction: column; gap: 12px; }
	.consent-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.consent-label { font-size: 0.88rem; font-weight: 500; color: #1a1a2e; }
	.consent-status { padding: 3px 12px; border-radius: 100px; font-size: 0.75rem; font-weight: 700; }
	.consent-status.granted { background: rgba(0,184,148,0.1); color: #00B894; }
	.consent-status.denied { background: rgba(255,107,107,0.08); color: #FF6B6B; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } .setting-row { flex-direction: column; align-items: flex-start; gap: 12px; } }
</style>
