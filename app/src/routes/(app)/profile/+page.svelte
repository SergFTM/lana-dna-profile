<script lang="ts">
	import { onMount } from 'svelte';
	let { data } = $props();

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Профиль — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<header class="hub-header reveal">
		<div class="avatar">{data.user.name?.charAt(0) ?? '?'}</div>
		<div>
			<h1>{data.user.name}</h1>
			<p class="email">{data.user.email}</p>
		</div>
	</header>

	<section class="card reveal" style="--delay: 80ms">
		<h2 class="card-heading">Личная информация</h2>
		<div class="info-grid">
			<div class="info-row"><span class="info-label">Имя</span><span class="info-value">{data.user.name}</span></div>
			<div class="info-row"><span class="info-label">Email</span><span class="info-value">{data.user.email}</span></div>
			<div class="info-row"><span class="info-label">Роль</span><span class="info-value badge">{data.user.role === 'ADMIN' ? 'Администратор' : 'Пользователь'}</span></div>
			<div class="info-row"><span class="info-label">Язык</span><span class="info-value">{data.user.locale === 'en' ? 'English' : 'Русский'}</span></div>
		</div>
	</section>

	<section class="card reveal" style="--delay: 160ms">
		<h2 class="card-heading">Безопасность</h2>
		<div class="security-actions">
			<button class="action-btn">Сменить пароль</button>
			<button class="action-btn">Управление сессиями</button>
		</div>
	</section>

	<section class="card reveal" style="--delay: 240ms">
		<h2 class="card-heading">Данные и приватность</h2>
		<p class="card-desc">Вы контролируете свои генетические данные. Вы можете запросить экспорт или удаление в любое время.</p>
		<div class="security-actions">
			<button class="action-btn">Экспорт данных</button>
			<button class="action-btn danger">Удалить аккаунт</button>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; }
	.hub-header { display: flex; align-items: center; gap: 16px; padding: 8px 0; }
	.avatar { width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; display: flex; align-items: center; justify-content: center; font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.4rem; font-weight: 700; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.5rem; font-weight: 700; color: #1a1a2e; }
	.email { color: #868E96; font-size: 0.88rem; margin-top: 2px; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }
	.card-desc { font-size: 0.88rem; color: #495057; line-height: 1.6; margin-bottom: 20px; }

	.info-grid { display: flex; flex-direction: column; gap: 14px; }
	.info-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-radius: 12px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.05); }
	.info-label { font-size: 0.85rem; color: #868E96; font-weight: 500; }
	.info-value { font-size: 0.9rem; font-weight: 600; color: #1a1a2e; }
	.badge { padding: 3px 12px; border-radius: 100px; font-size: 0.78rem; background: rgba(10,186,181,0.08); color: #088F8A; }

	.security-actions { display: flex; gap: 10px; flex-wrap: wrap; }
	.action-btn { padding: 10px 24px; border-radius: 100px; font-size: 0.85rem; font-weight: 600; color: #088F8A; background: rgba(10,186,181,0.06); border: 1px solid rgba(10,186,181,0.15); cursor: pointer; transition: all 0.25s ease; }
	.action-btn:hover { background: rgba(10,186,181,0.12); border-color: rgba(10,186,181,0.3); }
	.action-btn.danger { color: #FF6B6B; background: rgba(255,107,107,0.06); border-color: rgba(255,107,107,0.15); }
	.action-btn.danger:hover { background: rgba(255,107,107,0.12); border-color: rgba(255,107,107,0.3); }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } }
</style>
