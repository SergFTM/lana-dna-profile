<script lang="ts">
	import { page } from '$app/state';

	interface Props {
		user: App.Locals['user'];
	}

	let { user }: Props = $props();
	let mobileMenuOpen = $state(false);
</script>

<header class="header">
	<div class="header-inner container">
		<a href="/" class="logo">
			<span class="logo-dna">&#x29BE;</span>
			<span class="logo-text">LANA <span class="logo-accent">DNA</span></span>
		</a>

		<nav class="nav-desktop">
			<a href="/" class:active={page.url.pathname === '/'}>Главная</a>
			<a href="/how-it-works" class:active={page.url.pathname === '/how-it-works'}>Как это работает</a>
			<a href="/products" class:active={page.url.pathname === '/products'}>Продукты</a>
			<a href="/science" class:active={page.url.pathname === '/science'}>Наука</a>
			<a href="/faq" class:active={page.url.pathname === '/faq'}>FAQ</a>
		</nav>

		<div class="header-actions">
			{#if user}
				<a href="/dashboard" class="btn btn-primary btn-sm">Кабинет</a>
			{:else}
				<a href="/login" class="btn btn-ghost btn-sm">Войти</a>
				<a href="/register" class="btn btn-primary btn-sm">Начать</a>
			{/if}

			<button
				class="mobile-menu-btn"
				onclick={() => mobileMenuOpen = !mobileMenuOpen}
				aria-label="Меню"
			>
				<span class="hamburger" class:open={mobileMenuOpen}></span>
			</button>
		</div>
	</div>

	{#if mobileMenuOpen}
		<nav class="nav-mobile">
			<a href="/" onclick={() => mobileMenuOpen = false}>Главная</a>
			<a href="/how-it-works" onclick={() => mobileMenuOpen = false}>Как это работает</a>
			<a href="/products" onclick={() => mobileMenuOpen = false}>Продукты</a>
			<a href="/science" onclick={() => mobileMenuOpen = false}>Наука</a>
			<a href="/faq" onclick={() => mobileMenuOpen = false}>FAQ</a>
			<hr />
			{#if user}
				<a href="/dashboard" onclick={() => mobileMenuOpen = false}>Кабинет</a>
			{:else}
				<a href="/login" onclick={() => mobileMenuOpen = false}>Войти</a>
				<a href="/register" class="btn btn-primary" onclick={() => mobileMenuOpen = false}>Начать</a>
			{/if}
		</nav>
	{/if}
</header>

<style>
	.header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: var(--header-height);
		background: rgba(255, 255, 255, 0.72);
		backdrop-filter: blur(20px) saturate(1.2);
		-webkit-backdrop-filter: blur(20px) saturate(1.2);
		border-bottom: 1px solid rgba(10, 186, 181, 0.08);
		z-index: var(--z-sticky);
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-family: var(--font-heading);
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--text-primary);
		text-decoration: none;
	}

	.logo-dna {
		font-size: 1.75rem;
		color: var(--tiffany);
		animation: spin-slow 8s linear infinite;
	}

	@keyframes spin-slow {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}

	.logo-accent {
		background: linear-gradient(135deg, #0ABAB5, #6C5CE7, #0ABAB5);
		background-size: 200% auto;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		animation: logo-grad 4s linear infinite;
	}

	@keyframes logo-grad {
		0% { background-position: 0% center; }
		100% { background-position: 200% center; }
	}

	.nav-desktop {
		display: flex;
		gap: var(--space-lg);
	}

	.nav-desktop a {
		font-size: var(--text-small);
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		padding: var(--space-xs) 0;
		border-bottom: 2px solid transparent;
		transition: all var(--transition-fast);
	}

	.nav-desktop a:hover,
	.nav-desktop a.active {
		color: var(--tiffany);
		border-bottom-color: var(--tiffany);
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.btn-sm {
		padding: 0.5rem 1rem;
		font-size: var(--text-small);
	}

	.mobile-menu-btn {
		display: none;
		width: 32px;
		height: 32px;
		align-items: center;
		justify-content: center;
	}

	.hamburger {
		display: block;
		width: 20px;
		height: 2px;
		background: var(--text-primary);
		position: relative;
		transition: all var(--transition-fast);
	}

	.hamburger::before,
	.hamburger::after {
		content: '';
		position: absolute;
		width: 100%;
		height: 2px;
		background: var(--text-primary);
		transition: all var(--transition-fast);
	}

	.hamburger::before { top: -6px; }
	.hamburger::after { top: 6px; }

	.hamburger.open {
		background: transparent;
	}
	.hamburger.open::before {
		top: 0;
		transform: rotate(45deg);
	}
	.hamburger.open::after {
		top: 0;
		transform: rotate(-45deg);
	}

	.nav-mobile {
		display: none;
		flex-direction: column;
		padding: var(--space-lg);
		background: var(--bg-card);
		border-bottom: 1px solid var(--border-color);
	}

	.nav-mobile a {
		padding: var(--space-md) 0;
		font-size: var(--text-body);
		color: var(--text-primary);
		border-bottom: 1px solid var(--border-color);
	}

	.nav-mobile hr {
		border: none;
		border-top: 1px solid var(--border-color);
		margin: var(--space-sm) 0;
	}

	@media (max-width: 768px) {
		.nav-desktop {
			display: none;
		}

		.mobile-menu-btn {
			display: flex;
		}

		.nav-mobile {
			display: flex;
		}
	}
</style>
