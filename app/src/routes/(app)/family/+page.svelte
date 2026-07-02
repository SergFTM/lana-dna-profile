<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	let selectedMember = $state('overview');

	const familyMembers = [
		{ id: 'overview', name: 'Семья', role: 'Обзор', icon: '👨‍👩‍👧‍👦' },
		{ id: 'svetlana', name: 'Светлана', role: 'Вы', icon: '👩' },
		{ id: 'alex', name: 'Алексей', role: 'Супруг', icon: '👨' },
		{ id: 'leo', name: 'Лео', role: 'Ребёнок', icon: '👦' },
		{ id: 'maria', name: 'Мария', role: 'Родитель', icon: '👵' }
	];

	const sharedRisks = [
		{ variant: 'MCM6', desc: 'Непереносимость лактозы', priority: 'high', shared: ['Светлана', 'Лео'] },
		{ variant: 'CYP1A2', desc: 'Медленный метаболизм кофеина', priority: 'high', shared: ['Светлана', 'Алексей'] },
		{ variant: 'MTHFR', desc: 'Сниженное усвоение фолата', priority: 'high', shared: ['Алексей', 'Мария'] }
	];

	const familyStrategy = [
		{ icon: '🥛', text: 'Лактозная чувствительность (Светлана, Лео): перейти на миндальное или овсяное молоко. Твёрдые сыры (мало лактозы) допустимы.' },
		{ icon: '☕', text: 'Метаболизм кофеина (Светлана, Алексей): перейти на "No Caffeine" после 14:00. Рассмотреть чай матча как альтернативу.' },
		{ icon: '🥬', text: 'Потребности фолата (Алексей, Мария): увеличить тёмную листовую зелень. Шпинат, брокколи — ежедневно. Добавка метилфолат.' }
	];

	const suggestedDinner = {
		title: 'Противовоспалительный семейный ужин',
		items: ['Запечённый лосось с куркумой', 'Киноа с травами', 'Салат из шпината и авокадо', 'Безлактозный десерт — кокосовый пудинг']
	};

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Семья — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={8} opacity={0.25} />

	<header class="hub-header reveal">
		<div>
			<div class="hub-label">FAMILY VAULT</div>
			<h1>Family DNA Vault</h1>
			<p>Генетическое управление здоровьем всей семьи</p>
		</div>
		<div class="header-actions">
			<button class="btn-icon" title="Поделиться">↗</button>
			<button class="btn-icon" title="Настройки">⚙️</button>
		</div>
	</header>

	<div class="family-layout">
		<!-- Sidebar -->
		<aside class="family-sidebar reveal" style="--delay: 80ms">
			{#each familyMembers as member}
				<button
					class="member-btn"
					class:active={selectedMember === member.id}
					onclick={() => selectedMember = member.id}
				>
					<span class="member-icon">{member.icon}</span>
					<div class="member-info">
						<span class="member-name">{member.name}</span>
						<span class="member-role">{member.role}</span>
					</div>
				</button>
			{/each}

			<div class="vault-secure">
				<span class="vault-icon">🔐</span>
				<h4>DNA Vault Secure</h4>
				<p>Генетические данные семьи зашифрованы и хранятся локально. Только вы имеете полный доступ.</p>
			</div>
		</aside>

		<!-- Main content -->
		<div class="family-main">
			<!-- Hereditary Risk Map -->
			<section class="card reveal" style="--delay: 160ms">
				<h2 class="card-heading">Hereditary Risk Map</h2>
				<p class="card-desc">Визуализация общих генетических маркеров. Раннее выявление паттернов позволяет проактивно корректировать образ жизни для всей семьи.</p>

				<div class="risks-grid">
					{#each sharedRisks as risk}
						<div class="risk-card">
							<span class="risk-badge high">HIGH PRIORITY</span>
							<h3 class="risk-variant">{risk.variant} Variant</h3>
							<p class="risk-desc">{risk.desc}</p>
							<p class="risk-shared">Общий для {risk.shared.length} членов семьи</p>
							<div class="risk-members">
								{#each risk.shared as name}
									<span class="risk-member-pill">{name.charAt(0)}</span>
									<span class="risk-member-name">{name}</span>
								{/each}
							</div>
							<a href="#" class="risk-link">Профилактика →</a>
						</div>
					{/each}
				</div>
			</section>

			<!-- Family AI Advisor -->
			<section class="card ai-card reveal" style="--delay: 240ms">
				<div class="ai-header">
					<span class="ai-icon">🤖</span>
					<div>
						<h2 class="card-heading" style="margin-bottom: 0">Family AI Advisor</h2>
						<p class="ai-sub">Умные рекомендации для всей семьи</p>
					</div>
				</div>

				<div class="strategy-section">
					<h3 class="strategy-title">🎯 Unified Strategy</h3>
					<p class="strategy-desc">На основе генетического пересечения между Светланой, Алексеем, Лео и Марией — оптимизированный семейный план:</p>

					<div class="strategy-list">
						{#each familyStrategy as item, i}
							<div class="strategy-item">
								<span class="strategy-num">{i + 1}.</span>
								<span class="strategy-icon">{item.icon}</span>
								<p>{item.text}</p>
							</div>
						{/each}
					</div>
				</div>

				<div class="dinner-card">
					<h4>🍽️ {suggestedDinner.title}</h4>
					<ul>
						{#each suggestedDinner.items as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			</section>
		</div>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 1100px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; position: relative; }
	.hub-label { font-size: 0.7rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #0ABAB5; margin-bottom: 4px; }
	.hub-header { display: flex; justify-content: space-between; align-items: flex-start; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem,3vw,1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }
	.header-actions { display: flex; gap: 8px; }
	.btn-icon { width: 36px; height: 36px; border-radius: 10px; border: 1px solid rgba(10,186,181,0.12); background: rgba(255,255,255,0.6); cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
	.btn-icon:hover { border-color: #0ABAB5; background: rgba(10,186,181,0.06); }

	.family-layout { display: grid; grid-template-columns: 220px 1fr; gap: 20px; }

	/* Sidebar */
	.family-sidebar { display: flex; flex-direction: column; gap: 4px; }
	.member-btn { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 14px; border: none; background: transparent; cursor: pointer; text-align: left; transition: all 0.2s; width: 100%; }
	.member-btn:hover { background: rgba(10,186,181,0.04); }
	.member-btn.active { background: rgba(10,186,181,0.08); border-left: 3px solid #0ABAB5; }
	.member-icon { font-size: 1.3rem; }
	.member-info { display: flex; flex-direction: column; }
	.member-name { font-size: 0.88rem; font-weight: 600; color: #1a1a2e; }
	.member-role { font-size: 0.72rem; color: #868E96; }

	.vault-secure { margin-top: 16px; padding: 20px; border-radius: 16px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.vault-icon { font-size: 1.5rem; display: block; margin-bottom: 8px; }
	.vault-secure h4 { font-size: 0.88rem; font-weight: 700; color: #088F8A; margin-bottom: 6px; }
	.vault-secure p { font-size: 0.75rem; color: #868E96; line-height: 1.5; }

	/* Main */
	.family-main { display: flex; flex-direction: column; gap: 20px; }

	.card { padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }
	.card-heading { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 12px; }
	.card-desc { font-size: 0.88rem; color: #495057; line-height: 1.6; margin-bottom: 20px; }

	/* Risks */
	.risks-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
	.risk-card { padding: 20px; border-radius: 16px; background: rgba(255,255,255,0.5); border: 1px solid rgba(10,186,181,0.06); }
	.risk-badge { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 0.65rem; font-weight: 800; letter-spacing: 0.5px; margin-bottom: 10px; }
	.risk-badge.high { background: rgba(255,107,107,0.1); color: #FF6B6B; }
	.risk-variant { font-size: 0.95rem; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
	.risk-desc { font-size: 0.78rem; color: #868E96; margin-bottom: 8px; }
	.risk-shared { font-size: 0.72rem; color: #868E96; margin-bottom: 8px; }
	.risk-members { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
	.risk-member-pill { width: 24px; height: 24px; border-radius: 50%; background: rgba(10,186,181,0.1); color: #088F8A; font-size: 0.7rem; font-weight: 700; display: flex; align-items: center; justify-content: center; }
	.risk-member-name { font-size: 0.75rem; color: #495057; margin-right: 8px; }
	.risk-link { font-size: 0.8rem; font-weight: 600; color: #0ABAB5; text-decoration: none; }
	.risk-link:hover { text-decoration: underline; }

	/* AI Advisor */
	.ai-card { border-left: 3px solid #0ABAB5; }
	.ai-header { display: flex; gap: 12px; align-items: center; margin-bottom: 20px; }
	.ai-icon { font-size: 1.8rem; }
	.ai-sub { font-size: 0.8rem; color: #868E96; margin-top: 2px; }

	.strategy-title { font-size: 0.95rem; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.strategy-desc { font-size: 0.85rem; color: #495057; line-height: 1.6; margin-bottom: 16px; }
	.strategy-list { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
	.strategy-item { display: flex; gap: 8px; align-items: flex-start; }
	.strategy-num { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.82rem; font-weight: 700; color: #0ABAB5; min-width: 20px; }
	.strategy-icon { font-size: 1.1rem; flex-shrink: 0; }
	.strategy-item p { font-size: 0.84rem; color: #495057; line-height: 1.6; }

	.dinner-card { padding: 20px; border-radius: 14px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.dinner-card h4 { font-size: 0.92rem; font-weight: 700; color: #1a1a2e; margin-bottom: 10px; }
	.dinner-card ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 6px; }
	.dinner-card li { font-size: 0.84rem; color: #495057; padding-left: 16px; position: relative; }
	.dinner-card li::before { content: '•'; position: absolute; left: 0; color: #0ABAB5; font-weight: 700; }

	@media (max-width: 768px) {
		.family-layout { grid-template-columns: 1fr; }
		.family-sidebar { flex-direction: row; flex-wrap: wrap; gap: 8px; }
		.member-btn { flex: 0 0 auto; padding: 8px 14px; }
		.vault-secure { display: none; }
		.risks-grid { grid-template-columns: 1fr; }
	}
	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 20px; } }
</style>
