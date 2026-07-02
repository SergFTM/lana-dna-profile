<script lang="ts">
	import { onMount } from 'svelte';

	let currentStep = $state(1);
	const totalSteps = 4;

	const steps = [
		{ num: 1, title: 'Подготовка', desc: 'Не ешьте и не пейте 30 минут до процедуры', icon: '📋' },
		{ num: 2, title: 'Сбор материала', desc: 'Используйте зонд из набора, проведите по внутренней стороне щеки', icon: '🧬' },
		{ num: 3, title: 'Упаковка', desc: 'Поместите зонд в пробирку и закройте крышкой', icon: '📦' },
		{ num: 4, title: 'Логистика', desc: 'Закажите курьера для отправки образца в лабораторию', icon: '🚚' }
	];

	let address = $state('');
	let date = $state('');
	let timeSlot = $state('09:00 - 12:00');

	function nextStep() { if (currentStep < totalSteps) currentStep++; }
	function prevStep() { if (currentStep > 1) currentStep--; }

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Сбор образца — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<header class="hub-header reveal">
		<a href="/dashboard" class="back-link">← Назад</a>
		<div>
			<div class="step-indicator">STEP {currentStep} OF {totalSteps}</div>
			<h1>{steps[currentStep - 1].title}</h1>
		</div>
	</header>

	<!-- Progress bar -->
	<div class="progress-bar reveal" style="--delay: 60ms">
		<div class="progress-fill" style="width: {(currentStep / totalSteps) * 100}%"></div>
	</div>

	<!-- Step content -->
	<div class="step-content card reveal" style="--delay: 120ms">
		{#if currentStep <= 3}
			<div class="step-visual">
				<span class="step-emoji">{steps[currentStep - 1].icon}</span>
			</div>
			<h2>{steps[currentStep - 1].title}</h2>
			<p class="step-desc">{steps[currentStep - 1].desc}</p>

			{#if currentStep === 1}
				<div class="checklist">
					<label class="check-item"><input type="checkbox" /> Не ели 30 минут</label>
					<label class="check-item"><input type="checkbox" /> Не пили кофе/чай</label>
					<label class="check-item"><input type="checkbox" /> Прополоскали рот водой</label>
				</div>
			{:else if currentStep === 2}
				<div class="instructions">
					<div class="instr-step"><span class="instr-num">1</span><p>Достаньте зонд из упаковки, не касаясь кончика</p></div>
					<div class="instr-step"><span class="instr-num">2</span><p>Проведите зондом 10 раз по внутренней стороне левой щеки</p></div>
					<div class="instr-step"><span class="instr-num">3</span><p>Повторите с правой стороной</p></div>
				</div>
			{:else}
				<div class="instructions">
					<div class="instr-step"><span class="instr-num">1</span><p>Поместите зонд в пробирку с раствором</p></div>
					<div class="instr-step"><span class="instr-num">2</span><p>Плотно закрутите крышку до щелчка</p></div>
					<div class="instr-step"><span class="instr-num">3</span><p>Аккуратно встряхните 5 раз</p></div>
					<div class="instr-step"><span class="instr-num">4</span><p>Поместите в пакет для отправки</p></div>
				</div>
			{/if}
		{:else}
			<div class="logistics-form">
				<h2>🚚 Адрес для курьера</h2>
				<div class="form-group">
					<label class="form-label">ПОЛНЫЙ АДРЕС</label>
					<input type="text" placeholder="ул. Здоровья, д. 123" bind:value={address} class="form-input" />
				</div>
				<div class="form-row">
					<div class="form-group">
						<label class="form-label">ДАТА</label>
						<input type="date" bind:value={date} class="form-input" />
					</div>
					<div class="form-group">
						<label class="form-label">ВРЕМЯ</label>
						<select bind:value={timeSlot} class="form-input">
							<option>09:00 - 12:00</option>
							<option>12:00 - 15:00</option>
							<option>15:00 - 18:00</option>
							<option>18:00 - 21:00</option>
						</select>
					</div>
				</div>
				<button class="btn-primary">Назначить забор</button>
			</div>
		{/if}
	</div>

	<!-- Navigation -->
	<div class="step-nav reveal" style="--delay: 180ms">
		<button class="nav-btn" onclick={prevStep} disabled={currentStep === 1}>← Назад</button>
		<a href="/intelligence" class="help-link">❓ Нужна помощь?</a>
		<button class="nav-btn nav-next" onclick={nextStep} disabled={currentStep === totalSteps}>Далее →</button>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 640px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; }
	.hub-header { display: flex; flex-direction: column; gap: 8px; }
	.back-link { font-size: 0.85rem; color: #868E96; text-decoration: none; }
	.step-indicator { font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; color: #0ABAB5; text-transform: uppercase; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.5rem; font-weight: 700; color: #1a1a2e; }

	.progress-bar { height: 4px; background: rgba(10,186,181,0.1); border-radius: 100px; overflow: hidden; }
	.progress-fill { height: 100%; background: linear-gradient(90deg, #0ABAB5, #089e9a); border-radius: 100px; transition: width 0.4s ease; }

	.card { padding: 32px; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); }

	.step-content { text-align: center; }
	.step-visual { margin-bottom: 20px; }
	.step-emoji { font-size: 3.5rem; }
	.step-content h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.3rem; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.step-desc { font-size: 0.92rem; color: #495057; line-height: 1.6; margin-bottom: 24px; }

	.checklist { display: flex; flex-direction: column; gap: 12px; text-align: left; max-width: 320px; margin: 0 auto; }
	.check-item { display: flex; align-items: center; gap: 10px; font-size: 0.88rem; color: #495057; cursor: pointer; }
	.check-item input { width: 18px; height: 18px; accent-color: #0ABAB5; }

	.instructions { display: flex; flex-direction: column; gap: 14px; text-align: left; max-width: 400px; margin: 0 auto; }
	.instr-step { display: flex; gap: 12px; align-items: flex-start; }
	.instr-num { width: 28px; height: 28px; border-radius: 50%; background: rgba(10,186,181,0.1); color: #088F8A; font-size: 0.82rem; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
	.instr-step p { font-size: 0.88rem; color: #495057; line-height: 1.5; }

	/* Logistics form */
	.logistics-form { text-align: left; }
	.logistics-form h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.2rem; font-weight: 700; color: #1a1a2e; margin-bottom: 20px; }
	.form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
	.form-label { font-size: 0.7rem; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #868E96; }
	.form-input { padding: 12px 16px; border-radius: 12px; border: 1px solid rgba(10,186,181,0.15); font-size: 0.88rem; background: rgba(255,255,255,0.6); outline: none; transition: border-color 0.2s; width: 100%; }
	.form-input:focus { border-color: #0ABAB5; }
	.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
	.btn-primary { width: 100%; padding: 14px; border-radius: 14px; font-size: 0.95rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); border: none; cursor: pointer; margin-top: 8px; transition: all 0.25s; }
	.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(10,186,181,0.3); }

	/* Nav */
	.step-nav { display: flex; justify-content: space-between; align-items: center; }
	.nav-btn { padding: 10px 20px; border-radius: 100px; font-size: 0.85rem; font-weight: 600; color: #868E96; background: transparent; border: 1px solid rgba(0,0,0,0.08); cursor: pointer; transition: all 0.2s; }
	.nav-btn:hover:not(:disabled) { color: #088F8A; border-color: rgba(10,186,181,0.2); }
	.nav-btn:disabled { opacity: 0.3; cursor: default; }
	.nav-next { color: #088F8A; border-color: rgba(10,186,181,0.2); }
	.help-link { font-size: 0.85rem; color: #0ABAB5; font-weight: 600; text-decoration: none; }
	.help-link:hover { text-decoration: underline; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .card { padding: 24px 20px; } .form-row { grid-template-columns: 1fr; } }
</style>
