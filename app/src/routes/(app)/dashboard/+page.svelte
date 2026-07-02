<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import AnimatedRings from '$lib/components/dna/AnimatedRings.svelte';
	import { toast } from '$lib/stores/toast';

	let { data } = $props();
	let loaded = $state(false);

	const statusSteps = [
		{ key: 'ORDERED', label: 'Заказан', icon: '📦' },
		{ key: 'RECEIVED', label: 'Получен', icon: '📬' },
		{ key: 'IN_LAB', label: 'В лаборатории', icon: '🔬' },
		{ key: 'RESULTS_READY', label: 'Результат готов', icon: '✅' }
	];

	const hubNav = [
		{ icon: '🛡️', label: 'Immunity Guardian', href: '/immunity' },
		{ icon: '✨', label: 'Beauty Strategist', href: '/beauty' },
		{ icon: '🧠', label: 'Neuro Hub', href: '/neuro' },
		{ icon: '🥗', label: 'Nutri-Genomics', href: '/nutrition' },
		{ icon: '☁️', label: 'Upload Data', href: '/uplift' }
	];

	const quickActions = [
		{ icon: '🎥', label: 'Telehealth', href: '/telehealth' },
		{ icon: '👨‍👩‍👧', label: 'Family DNA', href: '/family' },
		{ icon: '💬', label: 'Чат', href: '/chat' },
		{ icon: '💡', label: 'AI Хаб', href: '/intelligence' },
		{ icon: '📅', label: 'Запись', href: '/booking' },
		{ icon: '📥', label: 'Raw Data', href: '#' }
	];

	const aiQuote = 'Ваш вариант VDR указывает на сниженное усвоение витамина D. 15 мин дневного солнца или D3 с жирной пищей.';

	const sensitivities = [
		{ label: 'Лактоза', icon: '🥛' },
		{ label: 'Кофеин', icon: '☕' }
	];

	const scoreLabels: Record<string, string> = {
		vitamins: 'Витамины',
		metabolism: 'Метаболизм',
		neuro: 'Нейро',
		immunity: 'Иммунитет',
		antiaging: 'Anti-Age',
		detox: 'Детокс'
	};

	function getScoreColor(value: number): string {
		if (value >= 70) return '#00B894';
		if (value >= 40) return '#FFD93D';
		return '#FF6B6B';
	}

	async function handleLogout() {
		await fetch('/api/auth/logout', { method: 'POST' });
		toast.success('Вы вышли из аккаунта');
		goto('/');
	}

	let observer: IntersectionObserver;

	onMount(() => {
		observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('revealed');
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.1 }
		);
		// Show content, then observe reveals after DOM updates
		loaded = true;
		requestAnimationFrame(() => {
			document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
		});
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>Кабинет — LANA DNA Profile</title>
</svelte:head>

<div class="dash">
	<FloatingMolecules count={10} opacity={0.3} />

	{#if !loaded}
		<!-- Skeleton loading -->
		<div class="skel-bar skeleton"></div>
		<div class="skel-welcome">
			<div>
				<div class="skeleton" style="width: 220px; height: 28px; border-radius: 8px; margin-bottom: 8px"></div>
				<div class="skeleton" style="width: 140px; height: 16px; border-radius: 6px"></div>
			</div>
			<div class="skeleton" style="width: 80px; height: 36px; border-radius: 100px"></div>
		</div>
		<div class="skel-pills">
			{#each Array(5) as _}<div class="skeleton" style="width: {80 + Math.floor(_ ?? 0) * 20}px; height: 32px; border-radius: 100px"></div>{/each}
		</div>
		<div class="skel-card skeleton" style="height: 120px"></div>
		<div class="skel-row">
			<div class="skel-card skeleton" style="flex: 1; height: 240px"></div>
			<div style="display: flex; flex-direction: column; gap: 12px; width: 240px">
				<div class="skel-card skeleton" style="height: 110px"></div>
				<div class="skel-card skeleton" style="height: 110px"></div>
			</div>
		</div>
		<div class="skel-card skeleton" style="height: 100px"></div>
	{:else}

	<!-- Reminder bar -->
	<div class="reminder-bar reveal">
		Напоминание: ваша генетическая консультация запланирована на завтра в 10:00.
	</div>

	<!-- Welcome -->
	<section class="welcome reveal" style="--delay: 40ms">
		<div class="welcome-text">
			<h1>С возвращением, <span class="text-tiffany">{data.user.name}</span></h1>
			<p>Kit ID: {data.geneticProfile?.kitId ?? 'N/A'}</p>
		</div>
		<button class="btn-logout" onclick={handleLogout}>Выйти</button>
	</section>

	<!-- Hub Nav Pills -->
	<div class="hub-nav reveal" style="--delay: 60ms">
		{#each hubNav as item}
			<a href={item.href} class="hub-pill">{item.icon} {item.label}</a>
		{/each}
	</div>

	<!-- Action buttons -->
	<div class="top-actions reveal" style="--delay: 80ms">
		<a href="/booking" class="btn-book">📅 Book Expert</a>
		<a href="/collection" class="btn-outline-sm">🧬 Start Collection Guide</a>
	</div>

	<!-- Kit Status -->
	{#if data.geneticProfile}
		<section class="card reveal" style="--delay: 80ms">
			<h2 class="card-heading">Статус набора</h2>
			<p class="kit-id">Kit ID: <code>{data.geneticProfile.kitId}</code></p>
			<div class="status-steps">
				{#each statusSteps as step, i}
					{@const currentIdx = statusSteps.findIndex(s => s.key === data.geneticProfile?.kitStatus)}
					<div class="status-step" class:completed={i <= currentIdx} class:current={i === currentIdx}>
						<div class="step-dot">
							<span class="step-icon">{step.icon}</span>
						</div>
						<span class="step-label">{step.label}</span>
						{#if i < statusSteps.length - 1}
							<div class="step-connector" class:filled={i < currentIdx}></div>
						{/if}
					</div>
				{/each}
			</div>
		</section>
	{:else}
		<section class="card empty-card reveal" style="--delay: 80ms">
			<div class="empty-icon-wrap"><span class="empty-icon">🧬</span></div>
			<h2>У вас ещё нет ДНК профиля</h2>
			<p>Закажите набор, чтобы начать свой путь к персональным рекомендациям.</p>
			<a href="/products" class="btn-tiffany">Выбрать пакет</a>
		</section>
	{/if}

	<!-- Genetic Profile Summary + AI Quote -->
	{#if data.geneticProfile && Object.keys(data.geneticProfile.scores).length > 0}
		<div class="profile-row">
			<section class="card reveal" style="--delay: 160ms; flex: 1">
				<h2 class="card-heading">Genetic Profile Summary</h2>
				<p class="updated-label">Updated: Today</p>
				<!-- Radar chart SVG -->
				{#each [data.geneticProfile.scores] as scores}
					{@const labels = Object.keys(scores)}
					{@const values = Object.values(scores).map(Number)}
					<div class="radar-wrap">
						<svg viewBox="0 0 300 260" class="radar-svg">
							<!-- Background hexagon rings -->
							{#each [1, 0.75, 0.5, 0.25] as scale}
								<polygon
									points={labels.map((_, i) => {
										const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
										const r = 100 * scale;
										return `${150 + r * Math.cos(angle)},${130 + r * Math.sin(angle)}`;
									}).join(' ')}
									fill="none" stroke="rgba(10,186,181,0.1)" stroke-width="1"
								/>
							{/each}
							<!-- Data polygon -->
							<polygon
								points={values.map((v, i) => {
									const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
									const r = (v / 100) * 100;
									return `${150 + r * Math.cos(angle)},${130 + r * Math.sin(angle)}`;
								}).join(' ')}
								fill="rgba(10,186,181,0.15)" stroke="#0ABAB5" stroke-width="2"
							/>
							<!-- Labels -->
							{#each labels as label, i}
								{@const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2}
								{@const lx = 150 + 115 * Math.cos(angle)}
								{@const ly = 130 + 115 * Math.sin(angle)}
								<text x={lx} y={ly} text-anchor="middle" dominant-baseline="middle" fill="#495057" font-size="11" font-weight="600">
									{scoreLabels[label] ?? label}
								</text>
							{/each}
						</svg>
					</div>
				{/each}
			</section>

			<div class="side-col">
				<!-- AI Quote -->
				<div class="ai-quote-card reveal" style="--delay: 200ms">
					<div class="ai-badge">🧬 LANA DNA AI</div>
					<p>"{aiQuote}"</p>
					<span class="ai-source">Based on Expert Wellness Profile</span>
				</div>

				<!-- Sensitivities -->
				<div class="card reveal" style="--delay: 240ms">
					<h3 class="card-heading" style="font-size: 0.95rem">Sensitivities & Alerts</h3>
					<div class="sens-list">
						{#each sensitivities as s}
							<div class="sens-pill">{s.icon} {s.label}</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	{/if}

	<!-- Alerts -->
	{#if data.geneticProfile && data.geneticProfile.alerts.length > 0}
		<section class="card reveal" style="--delay: 280ms">
			<h2 class="card-heading">Genetic Insight: VDR <span class="impact-badge">HIGH IMPACT</span></h2>
			<div class="alerts-wrap">
				{#each data.geneticProfile.alerts as alert}
					<div class="alert-pill">{alert}</div>
				{/each}
			</div>
		</section>
	{/if}

	<!-- Quick Actions -->
	<section class="card reveal" style="--delay: 400ms">
		<h2 class="card-heading">Быстрые действия</h2>
		<div class="actions-grid">
			{#each quickActions as action}
				<a href={action.href} class="action-card">
					<span class="action-icon">{action.icon}</span>
					<span class="action-label">{action.label}</span>
				</a>
			{/each}
		</div>
	</section>

	{/if}
</div>

<style>
	/* Skeleton */
	.skel-bar { height: 40px; border-radius: 14px; }
	.skel-welcome { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; }
	.skel-pills { display: flex; gap: 8px; }
	.skel-card { border-radius: 20px; }
	.skel-row { display: flex; gap: 16px; }
	@media (max-width: 680px) { .skel-row { flex-direction: column; } .skel-row > div:last-child { width: 100% !important; } }

	:global(.reveal) {
		opacity: 0;
		transform: translateY(24px);
		transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}
	:global(.reveal.revealed) {
		opacity: 1;
		transform: translateY(0);
	}

	.dash {
		max-width: 800px;
		margin: 0 auto;
		padding: 32px 20px 48px;
		display: flex;
		flex-direction: column;
		gap: 20px;
		position: relative;
	}

	/* Welcome */
	.welcome {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 16px;
		padding: 8px 0;
	}
	.welcome h1 {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.4rem, 3vw, 1.8rem);
		font-weight: 700;
		color: #1a1a2e;
	}
	.text-tiffany { color: #0ABAB5; }
	.welcome p {
		color: #868E96;
		font-size: 0.88rem;
		margin-top: 4px;
	}
	.btn-logout {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 10px 20px;
		border-radius: 100px;
		font-size: 0.85rem;
		font-weight: 600;
		color: #868E96;
		background: rgba(255, 255, 255, 0.6);
		border: 1px solid rgba(0, 0, 0, 0.06);
		cursor: pointer;
		transition: all 0.25s ease;
		backdrop-filter: blur(8px);
	}
	.btn-logout:hover {
		color: #FF6B6B;
		border-color: rgba(255, 107, 107, 0.2);
		background: rgba(255, 107, 107, 0.06);
	}

	/* Card */
	.card {
		padding: 28px;
		border-radius: 20px;
		background: rgba(255, 255, 255, 0.65);
		border: 1px solid rgba(10, 186, 181, 0.08);
		backdrop-filter: blur(16px);
		box-shadow: 0 2px 12px rgba(10, 186, 181, 0.05);
	}
	.card-heading {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.1rem;
		font-weight: 700;
		color: #1a1a2e;
		margin-bottom: 20px;
	}

	/* Kit ID */
	.kit-id {
		font-size: 0.82rem;
		color: #868E96;
		margin-bottom: 20px;
	}
	.kit-id code {
		font-family: var(--font-mono, 'JetBrains Mono', monospace);
		color: #088F8A;
		background: rgba(10, 186, 181, 0.08);
		padding: 2px 10px;
		border-radius: 6px;
		font-size: 0.8rem;
	}

	/* Status Steps */
	.status-steps {
		display: flex;
		justify-content: space-between;
		position: relative;
	}
	.status-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		flex: 1;
		opacity: 0.35;
		transition: opacity 0.3s ease;
	}
	.status-step.completed, .status-step.current { opacity: 1; }
	.step-dot {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(10, 186, 181, 0.06);
		border: 2px solid rgba(10, 186, 181, 0.12);
		margin-bottom: 8px;
		transition: all 0.3s ease;
	}
	.status-step.current .step-dot {
		background: rgba(10, 186, 181, 0.1);
		border-color: #0ABAB5;
		box-shadow: 0 0 16px rgba(10, 186, 181, 0.2);
	}
	.step-icon { font-size: 1.3rem; }
	.step-label {
		font-size: 0.72rem;
		font-weight: 600;
		text-align: center;
		color: #495057;
	}
	.status-step.current .step-label {
		color: #088F8A;
		font-weight: 700;
	}
	.step-connector {
		position: absolute;
		top: 23px;
		left: calc(50% + 28px);
		right: calc(-50% + 28px);
		height: 2px;
		background: rgba(10, 186, 181, 0.1);
	}
	.step-connector.filled { background: rgba(10, 186, 181, 0.35); }

	/* Empty */
	.empty-card { text-align: center; padding: 48px 28px; }
	.empty-icon-wrap { margin-bottom: 16px; }
	.empty-icon { font-size: 3rem; }
	.empty-card h2 {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.2rem;
		font-weight: 700;
		color: #1a1a2e;
		margin-bottom: 8px;
	}
	.empty-card p {
		color: #868E96;
		font-size: 0.92rem;
		max-width: 360px;
		margin: 0 auto 24px;
		line-height: 1.6;
	}
	.btn-tiffany {
		display: inline-flex;
		padding: 12px 32px;
		border-radius: 100px;
		font-size: 0.92rem;
		font-weight: 700;
		color: #fff;
		background: linear-gradient(135deg, #0ABAB5, #089e9a);
		text-decoration: none;
		box-shadow: 0 4px 16px rgba(10, 186, 181, 0.25);
		transition: transform 0.25s ease, box-shadow 0.25s ease;
	}
	.btn-tiffany:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(10, 186, 181, 0.35);
	}

	/* Reminder bar */
	.reminder-bar {
		padding: 12px 20px;
		border-radius: 14px;
		font-size: 0.82rem;
		font-weight: 600;
		color: #088F8A;
		background: rgba(10, 186, 181, 0.08);
		border: 1px solid rgba(10, 186, 181, 0.15);
		text-align: center;
	}

	/* Hub Nav Pills */
	.hub-nav {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}
	.hub-pill {
		padding: 8px 16px;
		border-radius: 100px;
		font-size: 0.78rem;
		font-weight: 600;
		color: #495057;
		background: rgba(255, 255, 255, 0.7);
		border: 1px solid rgba(10, 186, 181, 0.1);
		text-decoration: none;
		white-space: nowrap;
		transition: all 0.25s ease;
		backdrop-filter: blur(8px);
	}
	.hub-pill:hover {
		color: #088F8A;
		border-color: rgba(10, 186, 181, 0.3);
		background: rgba(10, 186, 181, 0.06);
		transform: translateY(-1px);
	}

	/* Top Actions */
	.top-actions {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
	}
	.btn-book {
		padding: 10px 22px;
		border-radius: 100px;
		font-size: 0.85rem;
		font-weight: 700;
		color: #fff;
		background: linear-gradient(135deg, #0ABAB5, #089e9a);
		text-decoration: none;
		box-shadow: 0 4px 16px rgba(10, 186, 181, 0.2);
		transition: all 0.25s ease;
	}
	.btn-book:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(10, 186, 181, 0.3);
	}
	.btn-outline-sm {
		padding: 10px 22px;
		border-radius: 100px;
		font-size: 0.85rem;
		font-weight: 600;
		color: #088F8A;
		background: rgba(255, 255, 255, 0.6);
		border: 1.5px solid rgba(10, 186, 181, 0.2);
		text-decoration: none;
		backdrop-filter: blur(8px);
		transition: all 0.25s ease;
	}
	.btn-outline-sm:hover {
		border-color: rgba(10, 186, 181, 0.4);
		background: rgba(10, 186, 181, 0.06);
		transform: translateY(-1px);
	}

	/* Profile Row (radar + side column) */
	.profile-row {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}
	.side-col {
		display: flex;
		flex-direction: column;
		gap: 16px;
		width: 260px;
		flex-shrink: 0;
	}
	.updated-label {
		font-size: 0.75rem;
		color: #868E96;
		margin-top: -12px;
		margin-bottom: 12px;
	}

	/* Radar Chart */
	.radar-wrap {
		display: flex;
		justify-content: center;
		padding: 8px 0;
	}
	.radar-svg {
		width: 100%;
		max-width: 280px;
		height: auto;
	}

	/* AI Quote Card */
	.ai-quote-card {
		padding: 20px;
		border-radius: 16px;
		background: linear-gradient(135deg, rgba(10, 186, 181, 0.06), rgba(108, 92, 231, 0.04));
		border: 1px solid rgba(10, 186, 181, 0.12);
	}
	.ai-quote-card p {
		font-size: 0.85rem;
		color: #495057;
		line-height: 1.6;
		font-style: italic;
		margin: 10px 0 8px;
	}
	.ai-badge {
		display: inline-block;
		padding: 4px 12px;
		border-radius: 100px;
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.5px;
		color: #fff;
		background: linear-gradient(135deg, #0ABAB5, #6C5CE7);
	}
	.ai-source {
		font-size: 0.72rem;
		color: #868E96;
	}

	/* Sensitivities */
	.sens-list {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.sens-pill {
		padding: 8px 14px;
		border-radius: 100px;
		font-size: 0.8rem;
		font-weight: 600;
		color: #495057;
		background: rgba(255, 217, 61, 0.1);
		border: 1px solid rgba(255, 217, 61, 0.2);
	}

	/* Impact Badge */
	.impact-badge {
		display: inline-block;
		padding: 2px 10px;
		border-radius: 6px;
		font-size: 0.68rem;
		font-weight: 800;
		color: #fff;
		background: #FF6B6B;
		vertical-align: middle;
		margin-left: 8px;
	}

	/* Alerts */
	.alerts-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
	.alert-pill {
		padding: 8px 16px;
		border-radius: 100px;
		font-size: 0.82rem;
		font-weight: 600;
		background: rgba(255, 107, 107, 0.08);
		color: #e55b5b;
		border: 1px solid rgba(255, 107, 107, 0.12);
	}

	/* Quick Actions */
	.actions-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
		gap: 12px;
	}
	.action-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 20px 12px;
		border-radius: 16px;
		background: rgba(255, 255, 255, 0.7);
		border: 1px solid rgba(10, 186, 181, 0.06);
		text-decoration: none;
		color: #1a1a2e;
		transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.action-card:hover {
		transform: translateY(-4px);
		background: rgba(255, 255, 255, 0.9);
		border-color: rgba(10, 186, 181, 0.15);
		box-shadow: 0 8px 28px rgba(10, 186, 181, 0.1);
	}
	.action-icon { font-size: 1.6rem; }
	.action-label { font-size: 0.8rem; font-weight: 600; color: #495057; }

	@media (max-width: 680px) {
		.profile-row { flex-direction: column; }
		.side-col { width: 100%; }
	}

	@media (max-width: 480px) {
		.dash { padding: 20px 16px 40px; }
		.card { padding: 20px; }
		.actions-grid { grid-template-columns: repeat(3, 1fr); }
		.hub-nav { gap: 6px; }
		.hub-pill { padding: 6px 12px; font-size: 0.72rem; }
		.top-actions { flex-direction: column; }
		.top-actions a { text-align: center; }
	}
</style>
