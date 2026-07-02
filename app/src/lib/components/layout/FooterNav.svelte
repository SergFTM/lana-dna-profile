<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';

	async function handleLogout() {
		await fetch('/api/auth/logout', { method: 'POST' });
		goto('/login');
	}

	const primaryNav = [
		{ icon: '🏠', label: 'Главная', href: '/dashboard' },
		{ icon: '🥗', label: 'Питание', href: '/nutrition' },
		{ icon: '🧠', label: 'Нейро', href: '/neuro' },
		{ icon: '✨', label: 'Бьюти', href: '/beauty' },
		{ icon: '🛡️', label: 'Иммунитет', href: '/immunity' }
	];

	let moreOpen = $state(false);

	const secondaryNav = [
		{ icon: '💡', label: 'AI Хаб', href: '/intelligence' },
		{ icon: '📅', label: 'Запись', href: '/booking' },
		{ icon: '👨‍👩‍👧', label: 'Семья', href: '/family' },
		{ icon: '💬', label: 'Чат', href: '/chat' },
		{ icon: '🎥', label: 'Телемед', href: '/telehealth' },
		{ icon: '🧬', label: 'Продукты', href: '/products' },
		{ icon: '☁️', label: 'Загрузить', href: '/uplift' },
		{ icon: '📦', label: 'Сбор', href: '/collection' },
		{ icon: '⚙️', label: 'Настройки', href: '/settings' }
	];
</script>

<footer class="footer-nav">
	<nav class="footer-primary">
		<a href="/dashboard" class="nav-logo">
			<span class="logo-dna">&#x29BE;</span>
			<span class="logo-text">LANA</span>
		</a>
		{#each primaryNav as item}
			<a
				href={item.href}
				class="footer-item"
				class:active={page.url.pathname === item.href}
			>
				<span class="footer-icon">{item.icon}</span>
				<span class="footer-label">{item.label}</span>
				{#if page.url.pathname === item.href}
					<span class="active-dot"></span>
				{/if}
			</a>
		{/each}
		<button
			class="footer-item"
			class:active={moreOpen}
			onclick={() => moreOpen = !moreOpen}
		>
			<span class="footer-icon">⋯</span>
			<span class="footer-label">Ещё</span>
		</button>
		<button class="nav-logout" onclick={handleLogout}>Выйти</button>
	</nav>

	{#if moreOpen}
		<nav class="footer-secondary">
			{#each secondaryNav as item}
				<a
					href={item.href}
					class="secondary-item"
					class:active={page.url.pathname === item.href}
					onclick={() => moreOpen = false}
				>
					<span class="secondary-icon">{item.icon}</span>
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>
	{/if}
</footer>

<style>
	.footer-nav {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: var(--z-sticky);
		background: rgba(255, 255, 255, 0.72);
		backdrop-filter: blur(20px) saturate(1.2);
		-webkit-backdrop-filter: blur(20px) saturate(1.2);
		border-top: 1px solid rgba(10, 186, 181, 0.08);
		box-shadow: 0 -2px 16px rgba(10, 186, 181, 0.04);
	}

	.footer-primary {
		display: flex;
		align-items: center;
		justify-content: space-around;
		height: var(--footer-height);
		max-width: var(--max-width);
		margin: 0 auto;
	}

	.footer-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		padding: var(--space-xs) var(--space-sm);
		color: var(--text-muted);
		text-decoration: none;
		font-size: var(--text-xs);
		font-weight: 500;
		position: relative;
		transition: color var(--transition-fast);
		background: none;
		border: none;
		cursor: pointer;
		font-family: var(--font-body);
	}

	.footer-item:hover,
	.footer-item.active {
		color: var(--tiffany);
	}

	.footer-icon {
		font-size: 1.25rem;
		line-height: 1;
	}

	.footer-label {
		font-size: var(--text-xs);
	}

	.active-dot {
		position: absolute;
		top: -1px;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--tiffany);
	}

	.footer-secondary {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
		padding: var(--space-md) var(--space-lg);
		border-top: 1px solid var(--border-color);
		background: var(--bg-secondary);
		animation: slide-up 200ms ease;
	}

	@keyframes slide-up {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.secondary-item {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md);
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		font-size: var(--text-small);
		text-decoration: none;
		transition: all var(--transition-fast);
	}

	.secondary-item:hover,
	.secondary-item.active {
		background: var(--tiffany-glow);
		color: var(--tiffany);
	}

	.secondary-icon {
		font-size: 1.1rem;
	}

	.nav-logo,
	.nav-logout {
		display: none;
	}

	@media (min-width: 769px) {
		.footer-nav {
			position: fixed;
			top: 0;
			bottom: auto;
			border-top: none;
			border-bottom: 1px solid rgba(10, 186, 181, 0.08);
			box-shadow: 0 2px 16px rgba(10, 186, 181, 0.04);
		}

		.footer-primary {
			gap: var(--space-xs);
			justify-content: center;
			height: var(--header-height);
			padding: 0 var(--space-lg);
		}

		.footer-item {
			flex-direction: row;
			gap: 6px;
			padding: var(--space-xs) var(--space-md);
			border-radius: var(--radius-sm);
		}

		.footer-item:hover,
		.footer-item.active {
			background: var(--tiffany-glow);
		}

		.footer-icon {
			font-size: 1rem;
		}

		.active-dot {
			display: none;
		}

		.footer-secondary {
			justify-content: center;
		}

		.nav-logo {
			display: flex;
			align-items: center;
			gap: 6px;
			text-decoration: none;
			margin-right: auto;
			font-family: var(--font-heading);
			font-weight: 700;
			font-size: 1.15rem;
			color: var(--text-primary);
		}

		.nav-logo .logo-dna {
			font-size: 1.5rem;
			color: var(--tiffany);
		}

		.nav-logout {
			display: inline-flex;
			align-items: center;
			margin-left: auto;
			padding: 6px 16px;
			font-size: var(--text-small);
			font-weight: 500;
			color: var(--text-muted);
			background: none;
			border: none;
			cursor: pointer;
			font-family: var(--font-body);
			border-radius: var(--radius-sm);
			transition: all var(--transition-fast);
		}

		.nav-logout:hover {
			color: var(--danger, #e55b5b);
			background: rgba(255, 107, 107, 0.08);
		}
	}
</style>
