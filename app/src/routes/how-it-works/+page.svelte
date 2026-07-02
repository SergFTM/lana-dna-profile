<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';
	import DNADivider from '$lib/components/dna/DNADivider.svelte';

	const steps = [
		{ num: '01', icon: '🧬', title: 'Заказ набора', desc: 'Выберите подходящий КИТ и получите его курьером. Внутри — пробирка и инструкция.', color: '#0ABAB5' },
		{ num: '02', icon: '💧', title: 'Сбор биоматериала', desc: 'Соберите слюну по инструкции. Это займёт всего 2 минуты дома.', color: '#6C5CE7' },
		{ num: '03', icon: '📦', title: 'Отправка в лабораторию', desc: 'Запечатайте пробирку и вызовите курьера через приложение. Мы всё организуем.', color: '#FFD93D' },
		{ num: '04', icon: '🔬', title: 'Анализ ДНК', desc: 'Наша аккредитованная лаборатория проводит секвенирование и анализ 50+ генетических маркеров.', color: '#FF6B6B' },
		{ num: '05', icon: '📊', title: 'Ваш персональный отчёт', desc: 'Через 2-3 недели вы получите детальный генетический профиль в личном кабинете.', color: '#00B894' },
		{ num: '06', icon: '🤖', title: 'AI-куратор и эксперт', desc: 'Персональный AI и консультация генетика помогут превратить данные в действия.', color: '#0ABAB5' }
	];

	const techFeatures = [
		{ icon: '🧪', title: 'NGS Секвенирование', desc: 'Технология нового поколения для точного анализа вашего генома' },
		{ icon: '🔒', title: 'HIPAA & ISO 27001', desc: 'Ваши данные защищены по высшим стандартам безопасности' },
		{ icon: '⚡', title: '2-3 недели', desc: 'От сбора биоматериала до готового отчёта в вашем кабинете' },
		{ icon: '🎯', title: '50+ маркеров', desc: 'Комплексный анализ по 6 модулям здоровья и красоты' }
	];

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Как это работает — LANA DNA Profile</title></svelte:head>

<div class="page">
	<FloatingMolecules count={10} opacity={0.2} />

	<header class="hero reveal">
		<div class="hero-label">HOW IT WORKS</div>
		<h1>Как <span class="text-tiffany">это работает</span></h1>
		<p>От заказа до персональных рекомендаций — всего 6 простых шагов</p>
	</header>

	<!-- Steps -->
	<section class="steps-section">
		{#each steps as step, i}
			<div class="step-card reveal" style="--delay: {80 + i * 80}ms">
				<div class="step-num" style="color: {step.color}">{step.num}</div>
				<div class="step-icon-wrap" style="background: {step.color}15; border-color: {step.color}25">
					<span class="step-icon">{step.icon}</span>
				</div>
				<div class="step-content">
					<h3>{step.title}</h3>
					<p>{step.desc}</p>
				</div>
				{#if i < steps.length - 1}
					<div class="step-line" style="background: {step.color}20"></div>
				{/if}
			</div>
		{/each}
	</section>

	<DNADivider variant="helix" />

	<!-- Tech Features -->
	<section class="tech-section reveal" style="--delay: 100ms">
		<h2>Технологии и стандарты</h2>
		<div class="tech-grid">
			{#each techFeatures as feat, i}
				<div class="tech-card reveal" style="--delay: {160 + i * 80}ms">
					<span class="tech-icon">{feat.icon}</span>
					<h3>{feat.title}</h3>
					<p>{feat.desc}</p>
				</div>
			{/each}
		</div>
	</section>

	<DNADivider variant="wave" />

	<!-- CTA -->
	<section class="cta-section reveal" style="--delay: 200ms">
		<h2>Готовы начать?</h2>
		<p>Выберите свой КИТ и узнайте, что говорит ваша ДНК</p>
		<div class="cta-buttons">
			<a href="/products" class="btn-primary">Выбрать КИТ</a>
			<a href="/faq" class="btn-ghost">Частые вопросы</a>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.page { max-width: 800px; margin: 0 auto; padding: 32px 20px 64px; position: relative; }

	.hero { text-align: center; margin-bottom: 40px; }
	.hero-label { font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #0ABAB5; margin-bottom: 8px; }
	.hero h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.6rem, 3.5vw, 2.2rem); font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.hero p { color: #868E96; font-size: 0.95rem; max-width: 480px; margin: 0 auto; }
	.text-tiffany { color: #0ABAB5; }

	/* Steps */
	.steps-section { display: flex; flex-direction: column; gap: 0; margin-bottom: 40px; }
	.step-card { display: flex; align-items: flex-start; gap: 16px; padding: 24px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); position: relative; margin-bottom: 8px; }
	.step-num { font-family: var(--font-mono, 'JetBrains Mono', monospace); font-size: 0.75rem; font-weight: 800; min-width: 28px; padding-top: 4px; }
	.step-icon-wrap { width: 52px; height: 52px; border-radius: 16px; display: flex; align-items: center; justify-content: center; border: 1.5px solid; flex-shrink: 0; }
	.step-icon { font-size: 1.5rem; }
	.step-content h3 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1rem; font-weight: 700; color: #1a1a2e; margin-bottom: 4px; }
	.step-content p { font-size: 0.85rem; color: #868E96; line-height: 1.6; }
	.step-line { position: absolute; bottom: -8px; left: 48px; width: 2px; height: 8px; }

	/* Tech */
	.tech-section { text-align: center; margin: 40px 0; }
	.tech-section h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.3rem; font-weight: 700; color: #1a1a2e; margin-bottom: 24px; }
	.tech-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
	.tech-card { padding: 24px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); text-align: center; transition: transform 0.3s ease; }
	.tech-card:hover { transform: translateY(-4px); }
	.tech-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
	.tech-card h3 { font-size: 0.92rem; font-weight: 700; color: #1a1a2e; margin-bottom: 6px; }
	.tech-card p { font-size: 0.82rem; color: #868E96; line-height: 1.5; }

	/* CTA */
	.cta-section { text-align: center; padding: 48px 24px; border-radius: 24px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.cta-section h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.4rem; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.cta-section p { color: #868E96; font-size: 0.92rem; margin-bottom: 24px; }
	.cta-buttons { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
	.btn-primary { padding: 12px 32px; border-radius: 100px; font-size: 0.92rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); text-decoration: none; box-shadow: 0 4px 16px rgba(10,186,181,0.25); transition: all 0.25s; }
	.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(10,186,181,0.35); }
	.btn-ghost { padding: 12px 32px; border-radius: 100px; font-size: 0.92rem; font-weight: 600; color: #088F8A; background: rgba(255,255,255,0.6); border: 1.5px solid rgba(10,186,181,0.2); text-decoration: none; transition: all 0.25s; }
	.btn-ghost:hover { border-color: rgba(10,186,181,0.4); background: rgba(10,186,181,0.06); }

	@media (max-width: 480px) { .page { padding: 20px 16px 48px; } .step-card { flex-wrap: wrap; } .step-num { display: none; } }
</style>
