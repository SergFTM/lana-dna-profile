<script lang="ts">
	import { goto } from '$app/navigation';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleRegister(e: Event) {
		e.preventDefault();
		error = '';
		loading = true;

		try {
			const res = await fetch('/api/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, password })
			});

			const data = await res.json();

			if (!res.ok) {
				error = data.error;
				return;
			}

			goto('/dashboard');
		} catch {
			error = 'Ошибка подключения к серверу';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Регистрация — LANA DNA Profile</title>
</svelte:head>

<div class="auth-page">
	<div class="auth-glow auth-glow-1"></div>
	<div class="auth-glow auth-glow-2"></div>
	<div class="auth-bg-mesh"></div>

	<div class="auth-card">
		<div class="auth-header">
			<a href="/" class="auth-logo">LANA <span class="logo-accent">DNA</span></a>
			<h1>Создать аккаунт</h1>
			<p>Зарегистрируйтесь для доступа к ДНК профилю</p>
		</div>

		{#if error}
			<div class="auth-error">{error}</div>
		{/if}

		<form onsubmit={handleRegister}>
			<div class="form-group">
				<label for="name">Имя</label>
				<input
					id="name"
					type="text"
					class="auth-input"
					bind:value={name}
					placeholder="Ваше имя"
					required
				/>
			</div>

			<div class="form-group">
				<label for="email">Email</label>
				<input
					id="email"
					type="email"
					class="auth-input"
					bind:value={email}
					placeholder="name@example.com"
					required
				/>
			</div>

			<div class="form-group">
				<label for="password">Пароль</label>
				<input
					id="password"
					type="password"
					class="auth-input"
					bind:value={password}
					placeholder="Минимум 6 символов"
					minlength="6"
					required
				/>
			</div>

			<button type="submit" class="auth-submit" disabled={loading}>
				{#if loading}
					<span class="spinner"></span> Регистрация...
				{:else}
					Зарегистрироваться
				{/if}
			</button>
		</form>

		<p class="auth-footer">
			Уже есть аккаунт? <a href="/login">Войти</a>
		</p>
	</div>
</div>

<style>
	.auth-page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 24px;
		background: linear-gradient(160deg, #e8faf9 0%, #f0fffe 30%, #ffffff 55%, #eef6ff 80%, #e8faf9 100%);
		position: relative;
		overflow: hidden;
	}

	.auth-bg-mesh {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(10, 186, 181, 0.04) 1px, transparent 1px),
			linear-gradient(90deg, rgba(10, 186, 181, 0.04) 1px, transparent 1px);
		background-size: 50px 50px;
		mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%);
		-webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%);
	}

	.auth-glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(100px);
		pointer-events: none;
	}

	.auth-glow-1 {
		width: 400px;
		height: 400px;
		background: rgba(10, 186, 181, 0.12);
		top: -5%;
		right: -5%;
		animation: auth-float 8s ease-in-out infinite;
	}

	.auth-glow-2 {
		width: 350px;
		height: 350px;
		background: rgba(108, 92, 231, 0.07);
		bottom: -10%;
		left: -5%;
		animation: auth-float 10s ease-in-out infinite reverse;
	}

	@keyframes auth-float {
		0%, 100% { transform: translate(0, 0) scale(1); }
		50% { transform: translate(20px, -15px) scale(1.05); }
	}

	.auth-card {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: 440px;
		padding: 40px 36px;
		border-radius: 24px;
		background: rgba(255, 255, 255, 0.65);
		border: 1px solid rgba(10, 186, 181, 0.1);
		backdrop-filter: blur(20px);
		box-shadow: 0 8px 40px rgba(10, 186, 181, 0.08), 0 2px 8px rgba(0, 0, 0, 0.03);
	}

	.auth-header {
		text-align: center;
		margin-bottom: 28px;
	}

	.auth-logo {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.6rem;
		font-weight: 800;
		color: #1a1a2e;
		text-decoration: none;
		display: block;
		margin-bottom: 20px;
	}

	.logo-accent {
		background: linear-gradient(135deg, #0ABAB5, #6C5CE7, #0ABAB5);
		background-size: 200% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: logo-shift 4s linear infinite;
	}

	@keyframes logo-shift {
		0% { background-position: 0% center; }
		100% { background-position: 200% center; }
	}

	.auth-header h1 {
		font-family: var(--font-heading, 'Outfit', sans-serif);
		font-size: 1.35rem;
		font-weight: 700;
		color: #1a1a2e;
		margin-bottom: 6px;
	}

	.auth-header p {
		color: #868E96;
		font-size: 0.88rem;
	}

	.auth-error {
		padding: 12px 16px;
		background: rgba(255, 107, 107, 0.08);
		color: #e55b5b;
		border: 1px solid rgba(255, 107, 107, 0.15);
		border-radius: 12px;
		font-size: 0.88rem;
		margin-bottom: 16px;
		text-align: center;
	}

	.form-group {
		margin-bottom: 18px;
	}

	label {
		display: block;
		font-size: 0.82rem;
		font-weight: 600;
		margin-bottom: 6px;
		color: #495057;
	}

	.auth-input {
		width: 100%;
		padding: 14px 18px;
		border-radius: 12px;
		border: 1.5px solid rgba(10, 186, 181, 0.15);
		background: rgba(255, 255, 255, 0.8);
		font-size: 0.95rem;
		color: #1a1a2e;
		transition: border-color 0.25s ease, box-shadow 0.25s ease;
		outline: none;
		font-family: var(--font-body, 'Inter', sans-serif);
	}

	.auth-input::placeholder {
		color: #CED4DA;
	}

	.auth-input:focus {
		border-color: #0ABAB5;
		box-shadow: 0 0 0 3px rgba(10, 186, 181, 0.1);
	}

	.auth-submit {
		width: 100%;
		margin-top: 8px;
		padding: 14px 24px;
		border-radius: 100px;
		border: none;
		font-size: 0.95rem;
		font-weight: 700;
		color: #fff;
		background: linear-gradient(135deg, #0ABAB5, #089e9a);
		cursor: pointer;
		position: relative;
		overflow: hidden;
		transition: transform 0.25s ease, box-shadow 0.25s ease;
		box-shadow: 0 4px 16px rgba(10, 186, 181, 0.25);
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
	}

	.auth-submit:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(10, 186, 181, 0.35);
	}

	.auth-submit:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.auth-submit::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, transparent 40%, rgba(255, 255, 255, 0.15) 50%, transparent 60%);
		background-size: 200% 100%;
		animation: shimmer 3s ease-in-out infinite;
	}

	@keyframes shimmer {
		0% { background-position: 200% 0; }
		100% { background-position: -200% 0; }
	}

	.spinner {
		width: 16px;
		height: 16px;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-top-color: #fff;
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
	}

	@keyframes spin {
		to { transform: rotate(360deg); }
	}

	.auth-footer {
		text-align: center;
		margin-top: 24px;
		font-size: 0.88rem;
		color: #868E96;
	}

	.auth-footer a {
		color: #088F8A;
		font-weight: 600;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.auth-footer a:hover {
		color: #0ABAB5;
	}

	@media (max-width: 480px) {
		.auth-card {
			padding: 32px 24px;
		}
	}
</style>
