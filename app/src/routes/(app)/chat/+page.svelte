<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	let { data } = $props();

	const curator = {
		name: 'Д-р Сара Митчелл',
		role: 'КУРАТОР',
		status: 'Online',
		replyTime: '< 5 мин'
	};

	const geneticTargets = [
		{ label: 'Гидратация', current: 1.2, target: 2.5, unit: 'Л', color: '#0ABAB5' },
		{ label: 'Витамин D', current: 400, target: 1000, unit: 'IU', color: '#FFD93D' },
		{ label: 'Омега-3', current: 0.5, target: 2, unit: 'г', color: '#FF6B6B' }
	];

	let messages = $state([
		{ sender: 'curator', name: 'Д-р Митчелл', time: '10:49', text: 'Доброе утро! Я проверила ваши данные сна за прошлую ночь. Глубокий сон был немного низким (12%). Давайте сегодня сосредоточимся на продуктах с магнием для поддержки вашего гена CLOCK.' },
		{ sender: 'ai', name: 'Lana AI', time: '11:19', text: 'Не забудьте о цели по гидратации! Ваш вариант гена AQP1 указывает на потребность в воде выше среднего. Цель на сегодня: 2.5Л.' }
	]);
	let input = $state('');
	let chatMode = $state<'curator' | 'ai'>('curator');
	let chatEl: HTMLDivElement;

	function sendMessage() {
		const msg = input.trim();
		if (!msg) return;
		messages = [...messages, { sender: 'user', name: data.user.name, time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), text: msg }];
		input = '';
		setTimeout(() => { if (chatEl) chatEl.scrollTop = chatEl.scrollHeight; }, 50);
	}

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Чат — LANA DNA Profile</title></svelte:head>

<div class="chat-page">
	<FloatingMolecules count={6} opacity={0.15} />

	<!-- Header -->
	<header class="chat-header reveal">
		<a href="/dashboard" class="back-btn">←</a>
		<div class="curator-avatar">👩‍⚕️</div>
		<div class="curator-info">
			<div class="curator-name">{curator.name} <span class="curator-badge">{curator.role}</span></div>
			<div class="curator-status">{curator.status} · Ответ: {curator.replyTime}</div>
		</div>
		<button class="mode-toggle" onclick={() => chatMode = chatMode === 'curator' ? 'ai' : 'curator'}>
			Switch to {chatMode === 'curator' ? 'AI' : 'Куратор'}
		</button>
	</header>

	<!-- Genetic Targets Bar -->
	<div class="targets-bar reveal" style="--delay: 80ms">
		<span class="targets-label">⚡ ГЕНЕТИЧЕСКИЕ ЦЕЛИ НА СЕГОДНЯ</span>
		<div class="targets-list">
			{#each geneticTargets as t}
				<div class="target-item">
					<div class="target-info">
						<span class="target-name">{t.label}</span>
						<span class="target-progress">{t.current}/{t.target}{t.unit}</span>
					</div>
					<div class="target-bar">
						<div class="target-fill" style="width: {Math.min(100, (t.current / t.target) * 100)}%; background: {t.color}"></div>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Messages -->
	<div class="chat-messages" bind:this={chatEl}>
		{#each messages as msg}
			<div class="msg" class:msg-user={msg.sender === 'user'} class:msg-curator={msg.sender === 'curator'} class:msg-ai={msg.sender === 'ai'}>
				{#if msg.sender !== 'user'}
					<div class="msg-avatar">{msg.sender === 'curator' ? '👩‍⚕️' : '🤖'}</div>
				{/if}
				<div class="msg-bubble">
					<div class="msg-sender">
						<span class="msg-name">{msg.name}</span>
						<span class="msg-time">{msg.time}</span>
					</div>
					<p>{msg.text}</p>
				</div>
			</div>
		{/each}
	</div>

	<!-- Input -->
	<div class="chat-input-bar">
		<button class="input-action" title="Фото">🖼️</button>
		<input
			type="text"
			placeholder="Сообщение куратору..."
			bind:value={input}
			onkeydown={(e) => e.key === 'Enter' && sendMessage()}
		/>
		<button class="input-action" title="Голос">🎙️</button>
		<button class="send-btn" onclick={sendMessage} disabled={!input.trim()}>
			<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
		</button>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.chat-page { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; height: calc(100vh - 140px); position: relative; }

	/* Header */
	.chat-header { display: flex; align-items: center; gap: 12px; padding: 16px 20px; background: rgba(255,255,255,0.7); border-bottom: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(12px); }
	.back-btn { font-size: 1.2rem; color: #495057; text-decoration: none; padding: 4px; }
	.curator-avatar { font-size: 2rem; }
	.curator-info { flex: 1; }
	.curator-name { font-size: 0.95rem; font-weight: 700; color: #1a1a2e; }
	.curator-badge { font-size: 0.65rem; font-weight: 800; padding: 2px 8px; border-radius: 4px; background: rgba(10,186,181,0.1); color: #088F8A; margin-left: 6px; vertical-align: middle; letter-spacing: 0.5px; }
	.curator-status { font-size: 0.78rem; color: #00B894; margin-top: 2px; }
	.mode-toggle { padding: 8px 16px; border-radius: 100px; font-size: 0.8rem; font-weight: 600; color: #088F8A; background: rgba(10,186,181,0.06); border: 1px solid rgba(10,186,181,0.15); cursor: pointer; transition: all 0.2s; white-space: nowrap; }
	.mode-toggle:hover { background: rgba(10,186,181,0.12); }

	/* Targets */
	.targets-bar { padding: 12px 20px; background: rgba(255,255,255,0.5); border-bottom: 1px solid rgba(10,186,181,0.06); }
	.targets-label { font-size: 0.68rem; font-weight: 800; letter-spacing: 1px; color: #088F8A; text-transform: uppercase; display: block; margin-bottom: 10px; }
	.targets-list { display: flex; gap: 24px; }
	.target-item { flex: 1; }
	.target-info { display: flex; justify-content: space-between; margin-bottom: 4px; }
	.target-name { font-size: 0.78rem; font-weight: 600; color: #1a1a2e; }
	.target-progress { font-size: 0.72rem; font-family: var(--font-mono, 'JetBrains Mono', monospace); color: #868E96; }
	.target-bar { height: 4px; background: rgba(0,0,0,0.04); border-radius: 100px; overflow: hidden; }
	.target-fill { height: 100%; border-radius: 100px; transition: width 0.6s ease; }

	/* Messages */
	.chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
	.msg { display: flex; gap: 10px; align-items: flex-start; }
	.msg-user { flex-direction: row-reverse; }
	.msg-avatar { font-size: 1.5rem; flex-shrink: 0; margin-top: 4px; }
	.msg-bubble { max-width: 75%; padding: 14px 18px; border-radius: 18px; }
	.msg-curator .msg-bubble { background: rgba(255,255,255,0.7); border: 1px solid rgba(10,186,181,0.1); border-bottom-left-radius: 4px; }
	.msg-ai .msg-bubble { background: rgba(10,186,181,0.06); border: 1px solid rgba(10,186,181,0.12); border-bottom-left-radius: 4px; }
	.msg-user .msg-bubble { background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; border-bottom-right-radius: 4px; }
	.msg-sender { display: flex; gap: 8px; align-items: baseline; margin-bottom: 4px; }
	.msg-name { font-size: 0.78rem; font-weight: 700; }
	.msg-curator .msg-name { color: #0ABAB5; }
	.msg-ai .msg-name { color: #6C5CE7; }
	.msg-user .msg-name { color: rgba(255,255,255,0.8); }
	.msg-time { font-size: 0.68rem; color: #868E96; }
	.msg-user .msg-time { color: rgba(255,255,255,0.5); }
	.msg-bubble p { font-size: 0.88rem; line-height: 1.6; }

	/* Input */
	.chat-input-bar { display: flex; align-items: center; gap: 8px; padding: 12px 20px; background: rgba(255,255,255,0.8); border-top: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(12px); }
	.chat-input-bar input { flex: 1; padding: 12px 16px; border-radius: 100px; border: 1px solid rgba(10,186,181,0.12); font-size: 0.88rem; background: rgba(255,255,255,0.6); outline: none; transition: border-color 0.2s; }
	.chat-input-bar input:focus { border-color: #0ABAB5; }
	.input-action { width: 36px; height: 36px; border-radius: 50%; border: none; background: transparent; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }
	.send-btn { width: 42px; height: 42px; border-radius: 50%; border: none; background: #0ABAB5; color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
	.send-btn:hover:not(:disabled) { background: #089e9a; transform: scale(1.05); }
	.send-btn:disabled { opacity: 0.4; cursor: default; }

	@media (max-width: 480px) {
		.targets-list { flex-direction: column; gap: 10px; }
		.msg-bubble { max-width: 85%; }
		.mode-toggle { display: none; }
	}
</style>
