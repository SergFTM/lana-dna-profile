<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	let messages = $state<{ role: 'user' | 'ai'; text: string }[]>([
		{ role: 'ai', text: 'Привет! Я ваш персональный AI-куратор. Задайте вопрос о вашем генетическом профиле, питании, добавках или образе жизни.' }
	]);
	let input = $state('');
	let loading = $state(false);
	let chatEl: HTMLDivElement;

	const suggestions = [
		'Какие витамины мне нужны?',
		'Объясни мой риск по IL-6',
		'Составь план питания на день',
		'Какой спорт мне подходит?'
	];

	function scrollToBottom() {
		if (chatEl) chatEl.scrollTop = chatEl.scrollHeight;
	}

	async function sendMessage(text?: string) {
		const msg = text ?? input.trim();
		if (!msg || loading) return;

		messages = [...messages, { role: 'user', text: msg }];
		input = '';
		loading = true;
		setTimeout(scrollToBottom, 50);

		// Mock AI response (replace with actual API call later)
		await new Promise(r => setTimeout(r, 1200));

		const responses: Record<string, string> = {
			'Какие витамины мне нужны?': 'На основе вашего генетического профиля, приоритетные витамины:\n\n• **Витамин D3** — 2000 IU (сниженное усвоение по гену VDR)\n• **Метилфолат** — 400 мкг (вариант MTHFR C677T)\n• **Омега-3 DHA** — 1000mg (для нейропротекции)\n• **Магний глицинат** — 400mg (поддержка сна и нервной системы)',
			'Объясни мой риск по IL-6': 'Ген IL-6 кодирует интерлейкин-6 — ключевой маркер воспаления. Ваш вариант rs1800795 (G/C) связан с повышенной экспрессией IL-6, что означает более выраженный воспалительный ответ.\n\n**Что делать:**\n• Противовоспалительная диета (куркума, омега-3, ягоды)\n• Контроль уровня CRP через анализы\n• Избегать трансжиров и рафинированного сахара',
		};

		const aiText = responses[msg] ?? `Спасибо за вопрос! На основе вашего ДНК профиля, я рекомендую обратить внимание на следующее:\n\n• Учитывайте вашу генетическую предрасположенность при выборе стратегии\n• Проконсультируйтесь со специалистом для персонализации рекомендаций\n• Следите за обновлениями в вашем личном кабинете`;

		messages = [...messages, { role: 'ai', text: aiText }];
		loading = false;
		setTimeout(scrollToBottom, 50);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			sendMessage();
		}
	}

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>AI Хаб — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={6} opacity={0.2} />
	<header class="hub-header reveal">
		<span class="hub-icon">💡</span>
		<div>
			<h1>Intelligence <span class="text-tiffany">Hub</span></h1>
			<p>AI-куратор на базе вашего генетического профиля</p>
		</div>
	</header>

	<div class="chat-container reveal" style="--delay: 80ms">
		<div class="chat-messages" bind:this={chatEl}>
			{#each messages as msg}
				<div class="msg" class:msg-user={msg.role === 'user'} class:msg-ai={msg.role === 'ai'}>
					{#if msg.role === 'ai'}<span class="msg-avatar">🧬</span>{/if}
					<div class="msg-bubble">{@html msg.text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
				</div>
			{/each}
			{#if loading}
				<div class="msg msg-ai">
					<span class="msg-avatar">🧬</span>
					<div class="msg-bubble typing"><span></span><span></span><span></span></div>
				</div>
			{/if}
		</div>

		<div class="suggestions">
			{#each suggestions as s}
				<button class="suggestion-pill" onclick={() => sendMessage(s)}>{s}</button>
			{/each}
		</div>

		<div class="chat-input-wrap">
			<input
				class="chat-input"
				bind:value={input}
				onkeydown={handleKeydown}
				placeholder="Спросите о вашем генетическом профиле..."
				disabled={loading}
			/>
			<button class="send-btn" onclick={() => sendMessage()} disabled={loading || !input.trim()}>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
			</button>
		</div>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 800px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 20px; height: calc(100vh - 140px); position: relative; }
	.hub-header { display: flex; align-items: center; gap: 16px; flex-shrink: 0; }
	.hub-icon { font-size: 2.4rem; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.4rem,3vw,1.8rem); font-weight: 700; color: #1a1a2e; }
	.hub-header p { color: #868E96; font-size: 0.88rem; margin-top: 4px; }
	.text-tiffany { color: #0ABAB5; }

	.chat-container { flex: 1; display: flex; flex-direction: column; border-radius: 20px; background: rgba(255,255,255,0.65); border: 1px solid rgba(10,186,181,0.08); backdrop-filter: blur(16px); box-shadow: 0 2px 12px rgba(10,186,181,0.05); overflow: hidden; min-height: 0; }

	.chat-messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }

	.msg { display: flex; gap: 10px; align-items: flex-start; }
	.msg-user { flex-direction: row-reverse; }
	.msg-avatar { width: 32px; height: 32px; border-radius: 50%; background: rgba(10,186,181,0.1); display: flex; align-items: center; justify-content: center; font-size: 0.9rem; flex-shrink: 0; }
	.msg-bubble { padding: 14px 18px; border-radius: 16px; font-size: 0.88rem; line-height: 1.6; max-width: 80%; }
	.msg-ai .msg-bubble { background: rgba(10,186,181,0.06); color: #1a1a2e; border-bottom-left-radius: 4px; }
	.msg-user .msg-bubble { background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; border-bottom-right-radius: 4px; }

	.typing { display: flex; gap: 4px; padding: 14px 20px; }
	.typing span { width: 7px; height: 7px; border-radius: 50%; background: #0ABAB5; opacity: 0.4; animation: typing-dot 1.2s ease-in-out infinite; }
	.typing span:nth-child(2) { animation-delay: 0.2s; }
	.typing span:nth-child(3) { animation-delay: 0.4s; }
	@keyframes typing-dot { 0%, 60%, 100% { opacity: 0.3; transform: scale(0.8); } 30% { opacity: 1; transform: scale(1.1); } }

	.suggestions { display: flex; gap: 8px; padding: 0 24px 12px; flex-wrap: wrap; }
	.suggestion-pill { padding: 6px 14px; border-radius: 100px; font-size: 0.78rem; font-weight: 600; color: #088F8A; background: rgba(10,186,181,0.06); border: 1px solid rgba(10,186,181,0.12); cursor: pointer; transition: all 0.2s ease; white-space: nowrap; }
	.suggestion-pill:hover { background: rgba(10,186,181,0.12); border-color: rgba(10,186,181,0.25); }

	.chat-input-wrap { display: flex; gap: 8px; padding: 16px 20px; border-top: 1px solid rgba(10,186,181,0.06); background: rgba(255,255,255,0.5); }
	.chat-input { flex: 1; padding: 12px 18px; border-radius: 100px; border: 1.5px solid rgba(10,186,181,0.15); background: rgba(255,255,255,0.8); font-size: 0.9rem; color: #1a1a2e; outline: none; transition: border-color 0.25s ease, box-shadow 0.25s ease; font-family: var(--font-body, 'Inter', sans-serif); }
	.chat-input:focus { border-color: #0ABAB5; box-shadow: 0 0 0 3px rgba(10,186,181,0.1); }
	.chat-input::placeholder { color: #CED4DA; }
	.send-btn { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #0ABAB5, #089e9a); color: #fff; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform 0.2s ease, box-shadow 0.2s ease; box-shadow: 0 2px 8px rgba(10,186,181,0.2); flex-shrink: 0; }
	.send-btn:hover:not(:disabled) { transform: scale(1.05); box-shadow: 0 4px 16px rgba(10,186,181,0.3); }
	.send-btn:disabled { opacity: 0.5; cursor: not-allowed; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 20px; } .chat-messages { padding: 16px; } .msg-bubble { max-width: 90%; } .suggestions { padding: 0 16px 8px; } }
</style>
