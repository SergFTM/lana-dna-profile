<script lang="ts">
	import { toast } from '$lib/stores/toast';

	const typeStyles: Record<string, { bg: string; border: string; icon: string }> = {
		success: { bg: 'rgba(0,184,148,0.1)', border: 'rgba(0,184,148,0.25)', icon: '✓' },
		error: { bg: 'rgba(255,107,107,0.1)', border: 'rgba(255,107,107,0.25)', icon: '!' },
		info: { bg: 'rgba(10,186,181,0.1)', border: 'rgba(10,186,181,0.2)', icon: 'i' }
	};
	const typeTextColors: Record<string, string> = {
		success: '#00B894',
		error: '#e55b5b',
		info: '#088F8A'
	};
</script>

{#if $toast.length > 0}
	<div class="toast-container">
		{#each $toast as t (t.id)}
			{@const style = typeStyles[t.type]}
			<div class="toast-item" style="background: {style.bg}; border-color: {style.border}">
				<span class="toast-icon" style="background: {style.border}; color: #fff">{style.icon}</span>
				<span class="toast-msg" style="color: {typeTextColors[t.type]}">{t.message}</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	.toast-container {
		position: fixed;
		top: 80px;
		right: 20px;
		z-index: 9999;
		display: flex;
		flex-direction: column;
		gap: 8px;
		max-width: 360px;
	}

	.toast-item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 18px;
		border-radius: 14px;
		border: 1px solid;
		backdrop-filter: blur(16px);
		box-shadow: 0 4px 20px rgba(0,0,0,0.08);
		animation: toast-in 0.3s cubic-bezier(0.16,1,0.3,1);
	}

	.toast-icon {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.72rem;
		font-weight: 800;
		flex-shrink: 0;
	}

	.toast-msg {
		font-size: 0.85rem;
		font-weight: 600;
		line-height: 1.4;
	}

	@keyframes toast-in {
		from { opacity: 0; transform: translateX(40px) scale(0.95); }
		to { opacity: 1; transform: translateX(0) scale(1); }
	}

	@media (max-width: 480px) {
		.toast-container { right: 12px; left: 12px; max-width: none; }
	}
</style>
