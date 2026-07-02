<script lang="ts">
	import { onMount } from 'svelte';

	import DNADivider from '$lib/components/dna/DNADivider.svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	import MicroscopeView from '$lib/components/dna/MicroscopeView.svelte';
	import AnimatedRings from '$lib/components/dna/AnimatedRings.svelte';
	import DNAArch from '$lib/components/dna/DNAArch.svelte';

	const features = [
		{ icon: '🥗', title: 'Питание', desc: 'Понимание индивидуальных особенностей метаболизма и пищевых реакций.', color: '#0ABAB5' },
		{ icon: '💊', title: 'Нутриенты', desc: 'Фокус на ключевых витаминах, микроэлементах и особенностях усвоения.', color: '#6C5CE7' },
		{ icon: '🧘', title: 'Стресс и восстановление', desc: 'Лучшее понимание реакции на нагрузку и режим восстановления.', color: '#FFD93D' },
		{ icon: '✨', title: 'Красота и кожа', desc: 'Особенности для персонального ухода и anti-age подхода.', color: '#FF6B6B' },
		{ icon: '🛡️', title: 'Иммунные особенности', desc: 'Дополнительный слой понимания индивидуальных биологических реакций.', color: '#0ABAB5' },
		{ icon: '📋', title: 'Рекомендации', desc: 'Не просто выводы, а следующий шаг: на что обратить внимание в жизни.', color: '#6C5CE7' }
	];

	const steps = [
		{ num: '01', title: 'Закажите набор', desc: 'Получите доступ в личный кабинет и выберите подходящий пакет.' },
		{ num: '02', title: 'Активируйте', desc: 'Привяжите набор по уникальному коду в личном кабинете.' },
		{ num: '03', title: 'Соберите образец', desc: 'Простая процедура дома с пошаговой инструкцией.' },
		{ num: '04', title: 'Получите результат', desc: 'Персональный отчёт с конкретными рекомендациями.' }
	];

	const faqItems = [
		{ q: 'Что показывает ДНК профиль?', a: 'ДНК профиль помогает лучше понять индивидуальные биологические особенности, которые могут быть полезны при выборе стратегии питания, восстановления, профилактики и образа жизни.' },
		{ q: 'Как берётся образец?', a: 'Образец собирается дома по инструкции с пошаговыми подсказками в личном кабинете.' },
		{ q: 'Как долго ждать результат?', a: 'Срок зависит от выбранного формата, но вы видите весь путь в системе статусов личного кабинета.' },
		{ q: 'Нужна ли консультация после результата?', a: 'Не всегда, но консультация помогает глубже понять отчёт и быстрее перейти к действиям.' },
		{ q: 'Как защищаются данные?', a: 'Защита данных — часть основной архитектуры. Пользователь контролирует доступ, согласия и статус персональной информации.' },
		{ q: 'Можно ли удалить данные?', a: 'В системе предусмотрен механизм управления данными, включая запрос на удаление профиля.' }
	];

	const privacyItems = [
		{ icon: '🔒', title: 'Шифрование данных', desc: 'AES-256 защита на всех уровнях' },
		{ icon: '👁️', title: 'Контроль доступа', desc: 'Только вы решаете, кто видит данные' },
		{ icon: '📜', title: 'Управление согласиями', desc: 'Гибкая система разрешений' },
		{ icon: '🗑️', title: 'Право на удаление', desc: 'Полный контроль над своими данными' }
	];

	let openFaq = $state(-1);
	let scrollY = $state(0);

	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('revealed');
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
		);

		const els = document.querySelectorAll('.reveal');
		for (const el of els) {
			observer.observe(el);
		}

		// Animated counters
		const counterEls = document.querySelectorAll<HTMLElement>('.stat-num[data-target]');
		const counterObs = new IntersectionObserver((entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					const el = e.target as HTMLElement;
					const target = parseInt(el.dataset.target ?? '0');
					const suffix = el.dataset.suffix ?? '';
					let current = 0;
					const step = Math.max(1, Math.ceil(target / 35));
					const interval = setInterval(() => {
						current = Math.min(current + step, target);
						el.textContent = current + suffix;
						if (current >= target) clearInterval(interval);
					}, 30);
					counterObs.unobserve(el);
				}
			}
		}, { threshold: 0.5 });
		counterEls.forEach(el => counterObs.observe(el));

		return () => { observer.disconnect(); counterObs.disconnect(); };
	});
</script>

<svelte:window bind:scrollY />

<svelte:head>
	<title>LANA DNA Profile — Персональная инструкция к вашему организму</title>
</svelte:head>

<!-- ═══════════════ HERO ═══════════════ -->
<section class="hero">
	<div class="hero-bg-mesh"></div>
	<!-- Lightweight SVG DNA helix -->
	<div class="hero-dna-svg" aria-hidden="true">
		<svg viewBox="0 0 200 600" xmlns="http://www.w3.org/2000/svg">
			<defs>
				<linearGradient id="dna-g1" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="#0ABAB5" stop-opacity="0.6"/>
					<stop offset="100%" stop-color="#6C5CE7" stop-opacity="0.3"/>
				</linearGradient>
				<linearGradient id="dna-g2" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="#6C5CE7" stop-opacity="0.5"/>
					<stop offset="100%" stop-color="#0ABAB5" stop-opacity="0.2"/>
				</linearGradient>
			</defs>
			<!-- Strand 1 -->
			<path d="M40,0 Q160,75 40,150 Q-80,225 40,300 Q160,375 40,450 Q-80,525 40,600" fill="none" stroke="url(#dna-g1)" stroke-width="2.5" stroke-linecap="round">
				<animate attributeName="d" dur="8s" repeatCount="indefinite" values="
					M40,0 Q160,75 40,150 Q-80,225 40,300 Q160,375 40,450 Q-80,525 40,600;
					M40,0 Q170,80 40,160 Q-90,240 40,320 Q170,400 40,480 Q-90,560 40,640;
					M40,0 Q160,75 40,150 Q-80,225 40,300 Q160,375 40,450 Q-80,525 40,600
				"/>
			</path>
			<!-- Strand 2 -->
			<path d="M160,0 Q-80,75 160,150 Q280,225 160,300 Q-80,375 160,450 Q280,525 160,600" fill="none" stroke="url(#dna-g2)" stroke-width="2.5" stroke-linecap="round">
				<animate attributeName="d" dur="8s" repeatCount="indefinite" values="
					M160,0 Q-80,75 160,150 Q280,225 160,300 Q-80,375 160,450 Q280,525 160,600;
					M160,0 Q-70,80 160,160 Q290,240 160,320 Q-70,400 160,480 Q290,560 160,640;
					M160,0 Q-80,75 160,150 Q280,225 160,300 Q-80,375 160,450 Q280,525 160,600
				"/>
			</path>
			<!-- Base pairs -->
			{#each Array(12) as _, i}
				{@const y = 25 + i * 50}
				{@const progress = (i % 4) / 4}
				{@const x1 = 40 + Math.sin(progress * Math.PI * 2) * 60}
				{@const x2 = 160 - Math.sin(progress * Math.PI * 2) * 60}
				<line x1={x1} y1={y} x2={x2} y2={y} stroke="rgba(10,186,181,0.15)" stroke-width="1">
					<animate attributeName="opacity" values="0.1;0.3;0.1" dur="{2 + i * 0.3}s" repeatCount="indefinite"/>
				</line>
				<circle cx={(x1 + x2) / 2} cy={y} r="2" fill="rgba(10,186,181,0.25)">
					<animate attributeName="r" values="1.5;3;1.5" dur="{2.5 + i * 0.2}s" repeatCount="indefinite"/>
				</circle>
			{/each}
			<!-- Floating particles -->
			{#each [30, 80, 120, 170, 250, 350, 430, 520] as py, i}
				{@const px = 60 + (i % 3) * 40}
				<circle cx={px} cy={py} r="1.5" fill="rgba(10,186,181,0.4)">
					<animate attributeName="cy" values="{py};{py - 15};{py}" dur="{4 + i}s" repeatCount="indefinite"/>
					<animate attributeName="opacity" values="0.2;0.6;0.2" dur="{3 + i * 0.5}s" repeatCount="indefinite"/>
				</circle>
			{/each}
		</svg>
	</div>
	<div class="hero-glow hero-glow-1"></div>
	<div class="hero-glow hero-glow-2"></div>
	<div class="hero-glow hero-glow-3"></div>

	<div
		class="hero-content container"
		style="transform: translateY({scrollY * 0.3}px); opacity: {Math.max(0, 1 - scrollY / 600)}"
	>
		<div class="hero-badge-wrap reveal">
			<span class="hero-badge">Генетический анализ нового поколения</span>
		</div>
		<h1 class="hero-title reveal">
			ДНК профиль:<br />
			<span class="gradient-text-animated">персональная инструкция</span><br />
			к вашему организму
		</h1>
		<p class="hero-subtitle reveal">
			Научно обоснованный генетический анализ, который помогает точнее понять
			особенности питания, метаболизма, восстановления и профилактики.
		</p>
		<div class="hero-actions reveal">
			<a href="/register" class="btn-glow">Получить ДНК профиль</a>
			<a href="#how-it-works" class="btn-outline-tiffany">Как это работает</a>
		</div>
	</div>

	<div class="hero-stats-bar" style="opacity: {Math.max(0, 1 - scrollY / 400)}">
		<div class="stat-pill reveal">
			<span class="stat-num" data-target="50" data-suffix="+">0</span>
			<span class="stat-txt">генетических маркеров</span>
		</div>
		<div class="stat-divider"></div>
		<div class="stat-pill reveal">
			<span class="stat-num" data-target="6" data-suffix="">0</span>
			<span class="stat-txt">модулей анализа</span>
		</div>
		<div class="stat-divider"></div>
		<div class="stat-pill reveal">
			<span class="stat-num" data-target="100" data-suffix="%">0</span>
			<span class="stat-txt">конфиденциально</span>
		</div>
	</div>

	<div class="scroll-indicator" style="opacity: {Math.max(0, 1 - scrollY / 200)}">
		<div class="scroll-line"></div>
	</div>
</section>

<!-- ═══════════ DIVIDER ═══════════ -->
<DNADivider variant="helix" />

<!-- ═══════════════ WHY ═══════════════ -->
<section class="section-white why-section">
	<FloatingMolecules count={8} opacity={0.35} />
	<div class="container">
		<h2 class="section-heading reveal">
			Одинаковые решения<br />
			<span class="text-tiffany">не работают одинаково</span> для всех
		</h2>
		<p class="section-subtitle reveal">
			Почему один человек легко переносит кофе, а другой чувствует тревожность.
			Почему одинаковая диета даёт разный эффект. Генетический профиль помогает
			учитывать индивидуальные особенности организма.
		</p>
		<div class="why-visual reveal">
			<MicroscopeView size={220} />
		</div>
	</div>
</section>

<!-- ═══════════ DIVIDER ═══════════ -->
<DNADivider variant="wave" />

<!-- ═══════════════ FEATURES ═══════════════ -->
<section class="section-tiffany features-section">
	<div class="container">
		<h2 class="section-heading reveal">
			Ваш профиль — это система<br />
			<span class="text-dark-accent">практических выводов</span>
		</h2>
		<div class="features-grid">
			{#each features as f, i}
				<div class="feature-card reveal" style="--delay: {i * 80}ms; --accent: {f.color}">
					<div class="feature-icon-wrap">
						<span class="feature-icon">{f.icon}</span>
					</div>
					<h3 class="feature-title">{f.title}</h3>
					<p class="feature-desc">{f.desc}</p>
					<div class="feature-glow"></div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════ DIVIDER ═══════════ -->
<DNADivider variant="pulse" />

<!-- ═══════════════ HOW IT WORKS ═══════════════ -->
<section class="section-white steps-section" id="how-it-works">
	<div class="container">
		<h2 class="section-heading reveal">
			Простой путь<br />
			<span class="text-tiffany">от набора до результата</span>
		</h2>
		<div class="timeline">
			{#each steps as step, i}
				<div class="timeline-item reveal" style="--delay: {i * 120}ms">
					<div class="timeline-dot">
						<span>{step.num}</span>
					</div>
					<div class="timeline-content">
						<h3>{step.title}</h3>
						<p>{step.desc}</p>
					</div>
					{#if i < steps.length - 1}
						<div class="timeline-line"></div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ SCIENCE ═══════════════ -->
<section class="section-tiffany science-section">
	<div class="container">
		<div class="science-card reveal">
			<div class="science-infographic">
				<!-- Pipeline: DNA → Lab → AI → You -->
				<div class="info-step">
					<div class="info-circle" style="background: linear-gradient(135deg, #0ABAB5, #089e9a)">
						<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M16 4c-2 0-3 2-3 2s-1 3 0 6c1 3 0 6 0 6s1 2 3 2 3-2 3-2-1-3 0-6c1-3 0-6 0-6s-1-2-3-2z" stroke="#fff" stroke-width="1.5" fill="none"/>
							<path d="M13 8h6M13 12h6M13 16h6M13 20h6" stroke="#fff" stroke-width="1" opacity="0.6"/>
						</svg>
					</div>
					<span class="info-label">ДНК образец</span>
					<span class="info-sub">50+ маркеров</span>
				</div>
				<div class="info-arrow">
					<svg viewBox="0 0 40 12" fill="none"><path d="M0 6h32M28 2l6 4-6 4" stroke="#0ABAB5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/></svg>
				</div>
				<div class="info-step">
					<div class="info-circle" style="background: linear-gradient(135deg, #6C5CE7, #5b4bd5)">
						<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
							<rect x="8" y="14" width="16" height="12" rx="2" stroke="#fff" stroke-width="1.5"/>
							<path d="M12 14V10a4 4 0 018 0v4" stroke="#fff" stroke-width="1.5" fill="none"/>
							<circle cx="16" cy="20" r="2" fill="#fff"/>
						</svg>
					</div>
					<span class="info-label">Лаборатория</span>
					<span class="info-sub">NGS анализ</span>
				</div>
				<div class="info-arrow">
					<svg viewBox="0 0 40 12" fill="none"><path d="M0 6h32M28 2l6 4-6 4" stroke="#6C5CE7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/></svg>
				</div>
				<div class="info-step">
					<div class="info-circle" style="background: linear-gradient(135deg, #FFD93D, #f0c830)">
						<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
							<circle cx="16" cy="16" r="8" stroke="#fff" stroke-width="1.5"/>
							<path d="M16 12v4l3 3" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
							<circle cx="16" cy="16" r="1.5" fill="#fff"/>
							<path d="M10 8l-2-2M22 8l2-2M10 24l-2 2M22 24l2 2" stroke="#fff" stroke-width="1" opacity="0.5"/>
						</svg>
					</div>
					<span class="info-label">AI-аналитика</span>
					<span class="info-sub">2M+ профилей</span>
				</div>
				<div class="info-arrow">
					<svg viewBox="0 0 40 12" fill="none"><path d="M0 6h32M28 2l6 4-6 4" stroke="#FFD93D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/></svg>
				</div>
				<div class="info-step">
					<div class="info-circle" style="background: linear-gradient(135deg, #00B894, #009e80)">
						<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M8 16l5 5 11-11" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</div>
					<span class="info-label">Ваш план</span>
					<span class="info-sub">Персональный</span>
				</div>
			</div>

			<!-- Stats row -->
			<div class="science-stats">
				<div class="stat-item">
					<span class="stat-num">99.9%</span>
					<span class="stat-desc">Точность NGS</span>
				</div>
				<div class="stat-divider"></div>
				<div class="stat-item">
					<span class="stat-num">6</span>
					<span class="stat-desc">Модулей анализа</span>
				</div>
				<div class="stat-divider"></div>
				<div class="stat-item">
					<span class="stat-num">2-3</span>
					<span class="stat-desc">Недели до результата</span>
				</div>
				<div class="stat-divider"></div>
				<div class="stat-item">
					<span class="stat-num">50+</span>
					<span class="stat-desc">Генетических маркеров</span>
				</div>
			</div>

			<div class="science-text">
				<h2>Сложную биологию переводим в <span class="text-tiffany">понятные решения</span></h2>
				<p>
					Генетический анализ не заменяет врача и не предсказывает судьбу. Его задача — дополнить картину
					и помочь точнее понять особенности обмена веществ.
				</p>
				<div class="science-highlight">
					<p>
						Гены — это не вся картина. На здоровье влияют питание, сон, активность, стресс, возраст и среда.
						Поэтому мы подаём результат как основу для более точных персональных решений.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════ DIVIDER ═══════════ -->
<DNADivider variant="helix" />

<!-- ═══════════════ PRIVACY ═══════════════ -->
<section class="section-white privacy-section">
	<FloatingMolecules count={6} opacity={0.25} />
	<div class="container">
		<h2 class="section-heading reveal">
			Ваши генетические данные<br />
			<span class="text-tiffany">требуют особой защиты</span>
		</h2>
		<p class="section-subtitle reveal">
			Доверие строится не только на технологии анализа, но и на прозрачном контроле над данными.
		</p>
		<div class="privacy-grid">
			{#each privacyItems as item, i}
				<div class="privacy-card reveal" style="--delay: {i * 100}ms">
					<span class="privacy-icon">{item.icon}</span>
					<h4>{item.title}</h4>
					<p>{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ FAQ ═══════════════ -->
<section class="section-tiffany faq-section">
	<div class="container">
		<h2 class="section-heading reveal">
			Частые <span class="text-dark-accent">вопросы</span>
		</h2>
		<div class="faq-list reveal">
			{#each faqItems as item, i}
				<div class="faq-item" class:open={openFaq === i}>
					<button class="faq-question" onclick={() => (openFaq = openFaq === i ? -1 : i)}>
						<span>{item.q}</span>
						<svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<polyline points="6 9 12 15 18 9"></polyline>
						</svg>
					</button>
					{#if openFaq === i}
						<div class="faq-answer">
							<p>{item.a}</p>
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════ DIVIDER ═══════════ -->
<DNADivider variant="wave" />

<!-- ═══════════════ CTA ═══════════════ -->
<section class="cta-section">
	<div class="cta-glow"></div>
	<div class="container">
		<div class="cta-content reveal">
			<div class="cta-arch">
				<DNAArch />
			</div>
			<h2>Начните с профиля, который помогает понять,<br />что делать <span class="gradient-text-animated">именно вам</span></h2>
			<p>Пройдите короткий квиз и получите подходящий формат ДНК профиля под ваши цели.</p>
			<a href="/register" class="btn-glow btn-glow-lg">Пройти квиз</a>
		</div>
	</div>
</section>

<!-- ═══════════════ FOOTER ═══════════════ -->
<footer class="landing-footer">
	<div class="container footer-inner">
		<div class="footer-grid">
			<div class="footer-brand">
				<span class="logo-text">LANA <span class="gradient-text-animated">DNA</span></span>
				<p>Платформа персональной биологии</p>
			</div>
			<div class="footer-links">
				<h4>Платформа</h4>
				<a href="/products">Продукты</a>
				<a href="/science">Научная база</a>
				<a href="/faq">FAQ</a>
			</div>
			<div class="footer-links">
				<h4>Поддержка</h4>
				<a href="/privacy">Приватность</a>
				<a href="/contacts">Контакты</a>
			</div>
			<div class="footer-links">
				<h4>Компания</h4>
				<a href="/for-specialists">Для специалистов</a>
				<a href="/blog">Блог</a>
			</div>
		</div>
		<div class="footer-bottom">
			<p>&copy; 2026 LANA DNA Profile. Все права защищены.</p>
		</div>
	</div>
</footer>

<style>
	/* ══════════ SCROLL REVEAL ══════════ */
	:global(.reveal) {
		opacity: 0;
		transform: translateY(32px);
		transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay, 0ms);
	}

	:global(.reveal.revealed) {
		opacity: 1;
		transform: translateY(0);
	}

	/* ══════════ HERO — light tiffany gradient ══════════ */
	.hero {
		position: relative;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background: linear-gradient(160deg, #e8faf9 0%, #f0fffe 25%, #ffffff 50%, #eef6ff 75%, #e8faf9 100%);
		color: #1a1a2e;
	}

	.hero-bg-mesh {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(10, 186, 181, 0.06) 1px, transparent 1px),
			linear-gradient(90deg, rgba(10, 186, 181, 0.06) 1px, transparent 1px);
		background-size: 60px 60px;
		mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%);
		-webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 70%);
	}

	.hero-dna-svg {
		position: absolute;
		right: 5%;
		top: 50%;
		transform: translateY(-50%);
		width: 180px;
		height: 500px;
		opacity: 0.5;
		pointer-events: none;
		z-index: 0;
	}
	.hero-dna-svg svg {
		width: 100%;
		height: 100%;
	}

	.hero-glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(120px);
		pointer-events: none;
	}

	.hero-glow-1 {
		width: 600px;
		height: 600px;
		background: rgba(10, 186, 181, 0.15);
		top: -10%;
		left: -5%;
		animation: float-glow 8s ease-in-out infinite;
	}

	.hero-glow-2 {
		width: 500px;
		height: 500px;
		background: rgba(108, 92, 231, 0.08);
		bottom: -15%;
		right: -8%;
		animation: float-glow 10s ease-in-out infinite reverse;
	}

	.hero-glow-3 {
		width: 400px;
		height: 400px;
		background: rgba(10, 186, 181, 0.1);
		top: 30%;
		right: 10%;
		animation: float-glow 12s ease-in-out infinite;
	}

	@keyframes float-glow {
		0%, 100% { transform: translate(0, 0) scale(1); }
		50% { transform: translate(30px, -20px) scale(1.1); }
	}

	.hero-content {
		position: relative;
		z-index: 2;
		text-align: center;
		max-width: 820px;
		margin: 0 auto;
		padding: 140px 24px 60px;
	}

	.hero-badge-wrap {
		margin-bottom: 28px;
	}

	.hero-badge {
		display: inline-block;
		padding: 8px 20px;
		border-radius: 100px;
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		background: rgba(10, 186, 181, 0.1);
		color: #088F8A;
		border: 1px solid rgba(10, 186, 181, 0.25);
		backdrop-filter: blur(8px);
	}

	.hero-title {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(2.4rem, 6vw, 4.2rem);
		font-weight: 800;
		line-height: 1.1;
		margin-bottom: 24px;
		color: #1a1a2e;
		letter-spacing: -0.02em;
	}

	.gradient-text-animated {
		background: linear-gradient(135deg, #0ABAB5, #6C5CE7, #0ABAB5);
		background-size: 200% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: gradient-shift 4s linear infinite;
	}

	@keyframes gradient-shift {
		0% { background-position: 0% center; }
		100% { background-position: 200% center; }
	}

	.hero-subtitle {
		font-size: 1.15rem;
		color: #495057;
		max-width: 580px;
		margin: 0 auto 36px;
		line-height: 1.7;
	}

	.hero-actions {
		display: flex;
		gap: 16px;
		justify-content: center;
		flex-wrap: wrap;
	}

	/* Glowing button */
	.btn-glow {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 14px 36px;
		border-radius: 100px;
		font-size: 0.95rem;
		font-weight: 700;
		color: #fff;
		background: linear-gradient(135deg, #0ABAB5, #089e9a);
		text-decoration: none;
		position: relative;
		overflow: hidden;
		transition: transform 0.25s ease, box-shadow 0.25s ease;
		box-shadow: 0 4px 20px rgba(10, 186, 181, 0.3), 0 2px 8px rgba(0, 0, 0, 0.08);
	}

	.btn-glow:hover {
		transform: translateY(-2px) scale(1.02);
		box-shadow: 0 8px 32px rgba(10, 186, 181, 0.4), 0 4px 16px rgba(0, 0, 0, 0.1);
	}

	.btn-glow::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, transparent 40%, rgba(255, 255, 255, 0.2) 50%, transparent 60%);
		background-size: 200% 100%;
		animation: shimmer 3s ease-in-out infinite;
	}

	@keyframes shimmer {
		0% { background-position: 200% 0; }
		100% { background-position: -200% 0; }
	}

	.btn-glow-lg {
		padding: 18px 48px;
		font-size: 1.05rem;
	}

	.btn-outline-tiffany {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 14px 36px;
		border-radius: 100px;
		font-size: 0.95rem;
		font-weight: 600;
		color: #088F8A;
		background: rgba(10, 186, 181, 0.06);
		border: 1px solid rgba(10, 186, 181, 0.25);
		text-decoration: none;
		transition: all 0.25s ease;
		backdrop-filter: blur(4px);
	}

	.btn-outline-tiffany:hover {
		background: rgba(10, 186, 181, 0.12);
		border-color: rgba(10, 186, 181, 0.45);
		transform: translateY(-2px);
		box-shadow: 0 4px 16px rgba(10, 186, 181, 0.15);
	}

	/* Hero stats bar */
	.hero-stats-bar {
		position: absolute;
		bottom: 80px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 2;
		display: flex;
		align-items: center;
		gap: 32px;
		padding: 16px 40px;
		border-radius: 100px;
		background: rgba(255, 255, 255, 0.6);
		border: 1px solid rgba(10, 186, 181, 0.12);
		backdrop-filter: blur(16px);
		box-shadow: 0 4px 24px rgba(10, 186, 181, 0.08);
	}

	.stat-pill {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
	}

	.stat-num {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.5rem;
		font-weight: 700;
		color: #088F8A;
	}

	.stat-txt {
		font-size: 0.72rem;
		color: #868E96;
		letter-spacing: 0.3px;
	}

	.stat-divider {
		width: 1px;
		height: 32px;
		background: rgba(10, 186, 181, 0.15);
	}

	/* Scroll indicator */
	.scroll-indicator {
		position: absolute;
		bottom: 24px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 2;
	}

	.scroll-line {
		width: 2px;
		height: 40px;
		background: linear-gradient(to bottom, #0ABAB5, transparent);
		border-radius: 2px;
		animation: scroll-pulse 2s ease-in-out infinite;
	}

	@keyframes scroll-pulse {
		0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
		50% { opacity: 1; transform: scaleY(1); }
	}

	/* ══════════ SECTION VARIANTS ══════════ */
	.section-white {
		padding: 120px 0;
		background: #ffffff;
		color: #1a1a2e;
		position: relative;
		overflow: hidden;
	}

	.section-tiffany {
		padding: 120px 0;
		background: linear-gradient(160deg, #e8faf9 0%, #f2fffe 40%, #eef8f7 100%);
		color: #1a1a2e;
		position: relative;
		overflow: hidden;
	}

	.section-heading {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.8rem, 4vw, 2.8rem);
		font-weight: 700;
		text-align: center;
		margin-bottom: 20px;
		line-height: 1.2;
		letter-spacing: -0.01em;
		color: #1a1a2e;
	}

	.section-subtitle {
		text-align: center;
		max-width: 620px;
		margin: 0 auto 60px;
		color: #495057;
		font-size: 1.05rem;
		line-height: 1.7;
	}

	.text-tiffany {
		color: #0ABAB5;
	}

	.text-dark-accent {
		color: #088F8A;
	}

	/* ══════════ WHY SECTION ══════════ */
	.why-section .section-subtitle {
		margin-bottom: 48px;
	}

	.why-visual {
		display: flex;
		justify-content: center;
		margin-top: 16px;
	}

	@keyframes orbit-spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	/* ══════════ FEATURES ══════════ */
	.features-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 20px;
		max-width: 980px;
		margin: 48px auto 0;
	}

	.feature-card {
		position: relative;
		padding: 32px 28px;
		border-radius: 20px;
		background: rgba(255, 255, 255, 0.65);
		border: 1px solid rgba(10, 186, 181, 0.1);
		backdrop-filter: blur(16px);
		transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
			border-color 0.35s ease,
			box-shadow 0.35s ease;
		overflow: hidden;
		box-shadow: 0 2px 12px rgba(10, 186, 181, 0.06);
	}

	.feature-card:hover {
		transform: translateY(-6px);
		border-color: rgba(10, 186, 181, 0.25);
		box-shadow: 0 16px 48px rgba(10, 186, 181, 0.12), 0 4px 16px rgba(0, 0, 0, 0.04);
	}

	.feature-glow {
		position: absolute;
		top: -60px;
		right: -60px;
		width: 140px;
		height: 140px;
		border-radius: 50%;
		background: var(--accent, #0ABAB5);
		opacity: 0;
		filter: blur(60px);
		transition: opacity 0.4s ease;
		pointer-events: none;
	}

	.feature-card:hover .feature-glow {
		opacity: 0.1;
	}

	.feature-icon-wrap {
		width: 52px;
		height: 52px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 14px;
		background: linear-gradient(135deg, rgba(10, 186, 181, 0.12), rgba(108, 92, 231, 0.06));
		margin-bottom: 18px;
	}

	.feature-icon {
		font-size: 1.6rem;
		transition: transform 0.3s ease;
	}

	.feature-card:hover .feature-icon {
		transform: scale(1.15);
		animation: icon-bounce 0.6s ease;
	}

	@keyframes icon-bounce {
		0% { transform: scale(1); }
		40% { transform: scale(1.25); }
		70% { transform: scale(1.1); }
		100% { transform: scale(1.15); }
	}

	.feature-title {
		font-size: 1.05rem;
		font-weight: 700;
		margin-bottom: 8px;
		color: #1a1a2e;
	}

	.feature-desc {
		font-size: 0.88rem;
		color: #495057;
		line-height: 1.6;
	}

	/* ══════════ TIMELINE STEPS ══════════ */
	.timeline {
		max-width: 600px;
		margin: 60px auto 0;
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.timeline-item {
		display: flex;
		align-items: flex-start;
		gap: 24px;
		position: relative;
		padding-bottom: 48px;
	}

	.timeline-item:last-child {
		padding-bottom: 0;
	}

	.timeline-dot {
		flex-shrink: 0;
		width: 52px;
		height: 52px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(10, 186, 181, 0.08);
		border: 2px solid rgba(10, 186, 181, 0.25);
		color: #088F8A;
		font-family: var(--font-mono, 'JetBrains Mono', monospace);
		font-size: 0.85rem;
		font-weight: 700;
		position: relative;
		z-index: 1;
	}

	.timeline-dot::after {
		content: '';
		position: absolute;
		inset: -6px;
		border-radius: 50%;
		border: 1.5px solid rgba(10, 186, 181, 0.12);
		animation: timeline-ring-pulse 3s ease-in-out infinite;
	}

	@keyframes timeline-ring-pulse {
		0%, 100% { transform: scale(1); opacity: 0.3; }
		50% { transform: scale(1.15); opacity: 0.7; }
	}

	.timeline-line {
		position: absolute;
		left: 25px;
		top: 52px;
		bottom: 0;
		width: 2px;
		background: linear-gradient(to bottom, rgba(10, 186, 181, 0.25), rgba(10, 186, 181, 0.05));
	}

	.timeline-content h3 {
		font-size: 1.1rem;
		font-weight: 700;
		margin-bottom: 6px;
		margin-top: 4px;
		color: #1a1a2e;
	}

	.timeline-content p {
		font-size: 0.9rem;
		color: #495057;
		line-height: 1.6;
	}

	/* ══════════ SCIENCE ══════════ */
	.science-card {
		display: flex;
		flex-direction: column;
		gap: 32px;
		max-width: 900px;
		margin: 0 auto;
		padding: 48px;
		border-radius: 24px;
		background: rgba(255, 255, 255, 0.6);
		border: 1px solid rgba(10, 186, 181, 0.1);
		backdrop-filter: blur(16px);
		box-shadow: 0 4px 24px rgba(10, 186, 181, 0.06);
	}

	.science-infographic {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		flex-wrap: wrap;
	}

	.info-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		min-width: 90px;
	}

	.info-circle {
		width: 64px;
		height: 64px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 16px rgba(0,0,0,0.1);
		transition: transform 0.3s ease;
	}
	.info-circle:hover { transform: scale(1.1); }
	.info-circle svg { width: 32px; height: 32px; }

	.info-label {
		font-size: 0.82rem;
		font-weight: 700;
		color: #1a1a2e;
	}
	.info-sub {
		font-size: 0.7rem;
		color: #868E96;
		font-weight: 600;
	}

	.info-arrow {
		width: 40px;
		flex-shrink: 0;
		margin-bottom: 28px;
	}
	.info-arrow svg { width: 100%; }

	/* Stats row */
	.science-stats {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 24px;
		flex-wrap: wrap;
	}
	.stat-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
	}
	.stat-num {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.6rem;
		font-weight: 800;
		color: #0ABAB5;
	}
	.stat-desc {
		font-size: 0.72rem;
		font-weight: 600;
		color: #868E96;
		text-transform: uppercase;
		letter-spacing: 0.3px;
	}
	.stat-divider {
		width: 1px;
		height: 36px;
		background: rgba(10, 186, 181, 0.15);
	}

	.science-text {
		text-align: center;
	}
	.science-text h2 {
		font-size: clamp(1.4rem, 3vw, 1.8rem);
		font-weight: 700;
		margin-bottom: 16px;
		line-height: 1.3;
		color: #1a1a2e;
	}

	.science-text p {
		font-size: 0.92rem;
		color: #495057;
		line-height: 1.7;
		margin-bottom: 16px;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.science-highlight {
		padding: 20px 24px;
		border-radius: 12px;
		background: rgba(10, 186, 181, 0.06);
		border-left: 3px solid #0ABAB5;
		text-align: left;
		max-width: 600px;
		margin: 0 auto;
	}

	.science-highlight p {
		margin-bottom: 0;
		color: #495057;
	}

	/* ══════════ PRIVACY ══════════ */
	.privacy-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 20px;
		max-width: 960px;
		margin: 0 auto;
	}

	.privacy-card {
		padding: 28px 24px;
		border-radius: 16px;
		background: rgba(255, 255, 255, 0.7);
		border: 1px solid rgba(10, 186, 181, 0.08);
		text-align: center;
		backdrop-filter: blur(12px);
		transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.03);
	}

	.privacy-card:hover {
		transform: translateY(-4px);
		border-color: rgba(10, 186, 181, 0.2);
		box-shadow: 0 12px 40px rgba(10, 186, 181, 0.1);
	}

	.privacy-icon {
		font-size: 2rem;
		display: block;
		margin-bottom: 12px;
		animation: privacy-float 4s ease-in-out infinite;
	}

	@keyframes privacy-float {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(-4px); }
	}

	.privacy-card h4 {
		font-size: 0.95rem;
		font-weight: 700;
		margin-bottom: 6px;
		color: #1a1a2e;
	}

	.privacy-card p {
		font-size: 0.82rem;
		color: #868E96;
		line-height: 1.5;
	}

	/* ══════════ FAQ ══════════ */
	.faq-list {
		max-width: 680px;
		margin: 48px auto 0;
	}

	.faq-item {
		border-bottom: 1px solid rgba(10, 186, 181, 0.1);
	}

	.faq-question {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 22px 0;
		font-size: 1rem;
		font-weight: 600;
		color: #1a1a2e;
		text-align: left;
		cursor: pointer;
	}

	.faq-chevron {
		width: 20px;
		height: 20px;
		flex-shrink: 0;
		color: #0ABAB5;
		transition: transform 0.3s ease;
	}

	.faq-item.open .faq-chevron {
		transform: rotate(180deg);
	}

	.faq-answer {
		padding: 0 0 22px;
		color: #495057;
		line-height: 1.7;
		font-size: 0.92rem;
		animation: faq-slide 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@keyframes faq-slide {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* ══════════ CTA ══════════ */
	.cta-section {
		position: relative;
		padding: 140px 0;
		background: linear-gradient(160deg, #0ABAB5 0%, #089e9a 40%, #078a86 100%);
		color: #fff;
		text-align: center;
		overflow: hidden;
	}

	.cta-glow {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 700px;
		height: 700px;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(255, 255, 255, 0.12), transparent 70%);
		pointer-events: none;
	}

	.cta-content {
		position: relative;
		z-index: 1;
		max-width: 640px;
		margin: 0 auto;
	}

	.cta-arch {
		margin-bottom: 24px;
		filter: brightness(1.8);
		opacity: 0.6;
	}

	.cta-content h2 {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: clamp(1.6rem, 3.5vw, 2.4rem);
		font-weight: 700;
		margin-bottom: 16px;
		line-height: 1.25;
		color: #fff;
	}

	.cta-content p {
		color: rgba(255, 255, 255, 0.75);
		font-size: 1.05rem;
		margin-bottom: 36px;
		line-height: 1.7;
	}

	.cta-section .btn-glow {
		background: #fff;
		color: #088F8A;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
	}

	.cta-section .btn-glow:hover {
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
	}

	.cta-section .gradient-text-animated {
		background: linear-gradient(135deg, #fff, #e0f7f6, #fff);
		background-size: 200% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: gradient-shift 4s linear infinite;
	}

	/* ══════════ FOOTER ══════════ */
	.landing-footer {
		background: #1a1a2e;
		color: rgba(255, 255, 255, 0.4);
		padding: 60px 0 32px;
	}

	.footer-inner {
		max-width: 1100px;
		margin: 0 auto;
		padding: 0 24px;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 1fr;
		gap: 48px;
		margin-bottom: 48px;
	}

	.footer-brand .logo-text {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.3rem;
		font-weight: 700;
		color: #fff;
		display: block;
		margin-bottom: 8px;
	}

	.footer-brand p {
		font-size: 0.82rem;
		color: rgba(255, 255, 255, 0.3);
	}

	.footer-links h4 {
		color: rgba(255, 255, 255, 0.7);
		font-size: 0.82rem;
		font-weight: 600;
		margin-bottom: 16px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.footer-links a {
		display: block;
		color: rgba(255, 255, 255, 0.35);
		font-size: 0.85rem;
		padding: 4px 0;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.footer-links a:hover {
		color: #0ABAB5;
	}

	.footer-bottom {
		border-top: 1px solid rgba(255, 255, 255, 0.06);
		padding-top: 24px;
		text-align: center;
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.2);
	}

	/* ══════════ RESPONSIVE ══════════ */
	@media (max-width: 768px) {
		.hero-dna-svg { width: 120px; opacity: 0.3; right: 0; }

		.hero-content {
			padding: 120px 20px 40px;
		}

		.hero-stats-bar {
			position: relative;
			bottom: auto;
			left: auto;
			transform: none;
			margin: 40px auto 60px;
			flex-wrap: wrap;
			gap: 20px;
			padding: 16px 24px;
		}

		.stat-divider {
			display: none;
		}

		.section-white,
		.section-tiffany {
			padding: 80px 0;
		}

		.features-grid {
			grid-template-columns: 1fr;
			max-width: 400px;
			margin: 36px auto 0;
		}

		.science-card {
			padding: 28px 20px;
		}

		.info-arrow { display: none; }
		.science-infographic { gap: 16px; }
		.info-circle { width: 52px; height: 52px; }
		.info-circle svg { width: 26px; height: 26px; }
		.info-label { font-size: 0.75rem; }

		.science-stats { gap: 16px; }
		.stat-num { font-size: 1.3rem; }
		.stat-divider { height: 28px; }

		.timeline {
			padding-left: 0;
		}

		.footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 32px;
		}

		.cta-section {
			padding: 100px 0;
		}
	}

	@media (max-width: 480px) {
		.hero-title {
			font-size: 2rem;
		}

		.footer-grid {
			grid-template-columns: 1fr;
		}

		.privacy-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
