<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	const faqs = [
		{ q: 'Что такое генетический тест LANA DNA?', a: 'Это анализ вашей ДНК по 50+ маркерам в 6 модулях: нутригеномика, нейрогеномика, дерматогенетика, иммуногеномика, anti-age и детокс. На основе результатов вы получаете персональные рекомендации.' },
		{ q: 'Как собрать биоматериал?', a: 'Вам нужно собрать небольшое количество слюны в специальную пробирку из набора. Процедура занимает 2 минуты и полностью безболезненна. Подробная инструкция прилагается.' },
		{ q: 'Сколько времени занимает анализ?', a: 'От момента получения биоматериала в лаборатории до готового отчёта — 2-3 недели. Вы получите уведомление, когда результаты будут готовы.' },
		{ q: 'Насколько точны результаты?', a: 'Мы используем NGS-секвенирование с покрытием >30x, что обеспечивает точность >99.9%. Каждый отчёт проверяется сертифицированным генетиком.' },
		{ q: 'Мои данные в безопасности?', a: 'Абсолютно. Мы соответствуем стандартам HIPAA и ISO 27001. Данные шифруются end-to-end, хранятся анонимизированно и никогда не передаются третьим лицам без вашего согласия.' },
		{ q: 'Могу ли я загрузить данные из 23andMe или Ancestry?', a: 'Да! Через раздел «Загрузить данные» вы можете импортировать файлы в форматах .txt, .vcf или .csv и получить наш расширенный анализ.' },
		{ q: 'Чем отличаются КИТы друг от друга?', a: 'Expert — полный анализ 50+ маркеров по всем 6 модулям с консультацией генетика. Beauty, Baby и Immunity — специализированные наборы, сфокусированные на конкретной области.' },
		{ q: 'Есть ли консультация с генетиком?', a: 'В КИТ Expert включена персональная консультация с сертифицированным генетиком. Для других КИТов консультацию можно заказать отдельно через телемед-кабинет.' },
		{ q: 'Что такое AI-куратор?', a: 'Это персональный AI-помощник, который анализирует ваш генетический профиль и даёт ежедневные рекомендации по питанию, добавкам и образу жизни на основе ваших данных.' },
		{ q: 'Можно ли сделать тест для ребёнка?', a: 'Да, КИТ Baby специально разработан для анализа генетического профиля детей с рекомендациями по питанию, развитию и иммунной системе.' }
	];

	let openIdx = $state<number | null>(null);

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>FAQ — LANA DNA Profile</title></svelte:head>

<div class="page">
	<FloatingMolecules count={8} opacity={0.2} />

	<header class="hero reveal">
		<div class="hero-label">FAQ</div>
		<h1>Частые <span class="text-tiffany">вопросы</span></h1>
		<p>Всё, что нужно знать о генетическом тестировании LANA DNA</p>
	</header>

	<div class="faq-list">
		{#each faqs as faq, i}
			<div
				class="faq-item reveal"
				class:open={openIdx === i}
				style="--delay: {60 + i * 40}ms"
			>
				<button class="faq-q" onclick={() => openIdx = openIdx === i ? null : i}>
					<span>{faq.q}</span>
					<span class="faq-arrow">{openIdx === i ? '−' : '+'}</span>
				</button>
				{#if openIdx === i}
					<div class="faq-a">
						<p>{faq.a}</p>
					</div>
				{/if}
			</div>
		{/each}
	</div>

	<!-- CTA -->
	<section class="cta-section reveal" style="--delay: 200ms">
		<h2>Не нашли ответ?</h2>
		<p>Напишите нам — наши специалисты помогут разобраться</p>
		<div class="cta-buttons">
			<a href="/chat" class="btn-primary">Написать в чат</a>
			<a href="/how-it-works" class="btn-ghost">Как это работает</a>
		</div>
	</section>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.page { max-width: 720px; margin: 0 auto; padding: 32px 20px 64px; position: relative; display: flex; flex-direction: column; gap: 32px; }

	.hero { text-align: center; }
	.hero-label { font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #0ABAB5; margin-bottom: 8px; }
	.hero h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.hero p { color: #868E96; font-size: 0.92rem; }
	.text-tiffany { color: #0ABAB5; }

	/* FAQ list */
	.faq-list { display: flex; flex-direction: column; gap: 8px; }
	.faq-item { border-radius: 16px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); overflow: hidden; transition: border-color 0.25s; }
	.faq-item.open { border-color: rgba(10,186,181,0.2); }
	.faq-q { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 18px 22px; font-size: 0.92rem; font-weight: 600; color: #1a1a2e; background: none; border: none; cursor: pointer; text-align: left; gap: 12px; transition: color 0.2s; }
	.faq-q:hover { color: #088F8A; }
	.faq-arrow { font-size: 1.2rem; font-weight: 700; color: #0ABAB5; flex-shrink: 0; width: 24px; text-align: center; }
	.faq-a { padding: 0 22px 18px; animation: faq-open 0.3s ease; }
	.faq-a p { font-size: 0.85rem; color: #495057; line-height: 1.7; }

	@keyframes faq-open { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }

	/* CTA */
	.cta-section { text-align: center; padding: 40px 24px; border-radius: 24px; background: rgba(10,186,181,0.04); border: 1px solid rgba(10,186,181,0.1); }
	.cta-section h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.3rem; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.cta-section p { color: #868E96; font-size: 0.88rem; margin-bottom: 20px; }
	.cta-buttons { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
	.btn-primary { padding: 12px 28px; border-radius: 100px; font-size: 0.88rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); text-decoration: none; box-shadow: 0 4px 16px rgba(10,186,181,0.25); transition: all 0.25s; }
	.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(10,186,181,0.35); }
	.btn-ghost { padding: 12px 28px; border-radius: 100px; font-size: 0.88rem; font-weight: 600; color: #088F8A; background: rgba(255,255,255,0.6); border: 1.5px solid rgba(10,186,181,0.2); text-decoration: none; transition: all 0.25s; }
	.btn-ghost:hover { border-color: rgba(10,186,181,0.4); background: rgba(10,186,181,0.06); }

	@media (max-width: 480px) { .page { padding: 20px 16px 48px; } .faq-q { padding: 14px 16px; font-size: 0.85rem; } .faq-a { padding: 0 16px 14px; } }
</style>
