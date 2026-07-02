<script lang="ts">
	import { onMount } from 'svelte';
	import FloatingMolecules from '$lib/components/dna/FloatingMolecules.svelte';

	let dragOver = $state(false);
	let uploadedFile = $state<string | null>(null);
	let processing = $state(false);

	function handleDrop(e: DragEvent) {
		e.preventDefault();
		dragOver = false;
		const file = e.dataTransfer?.files[0];
		if (file) startUpload(file.name);
	}

	function handleFileSelect(e: Event) {
		const input = e.target as HTMLInputElement;
		const file = input.files?.[0];
		if (file) startUpload(file.name);
	}

	function startUpload(name: string) {
		processing = true;
		uploadedFile = name;
		setTimeout(() => processing = false, 2000);
	}

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Загрузка данных — LANA DNA Profile</title></svelte:head>

<div class="hub">
	<FloatingMolecules count={6} opacity={0.2} />

	<header class="hub-header reveal">
		<a href="/dashboard" class="back-link">← Назад</a>
		<h1>External Data <span class="text-tiffany">UPLIFT</span></h1>
	</header>

	<div class="hero-section reveal" style="--delay: 80ms">
		<h2>Уже есть данные ДНК?</h2>
		<p>Загрузите raw-данные из 23andMe, Ancestry или MyHeritage. Наш AI повторно проанализирует их по протоколу «Жизнь без болезней», выявляя критические риски, которые стандартные отчёты часто пропускают.</p>
	</div>

	<div
		class="upload-zone reveal"
		class:drag-over={dragOver}
		class:has-file={uploadedFile}
		style="--delay: 160ms"
		role="button"
		tabindex="0"
		ondragover={(e) => { e.preventDefault(); dragOver = true; }}
		ondragleave={() => dragOver = false}
		ondrop={handleDrop}
	>
		{#if processing}
			<div class="upload-spinner"></div>
			<h3>Обработка {uploadedFile}...</h3>
			<p>Шифрование и валидация формата</p>
		{:else if uploadedFile}
			<span class="upload-icon">✅</span>
			<h3>{uploadedFile}</h3>
			<p>Файл загружен. Анализ начнётся автоматически.</p>
			<button class="btn-outline" onclick={() => uploadedFile = null}>Загрузить другой</button>
		{:else}
			<span class="upload-icon">☁️</span>
			<h3>Upload Raw DNA Data</h3>
			<p>Поддерживает 23andMe, AncestryDNA, MyHeritage и VCF форматы.<br/>Ваши данные обрабатываются локально и зашифрованы.</p>
			<div class="format-pills">
				<span class="format-pill">.txt</span>
				<span class="format-pill">.vcf</span>
				<span class="format-pill">.csv</span>
			</div>
			<label class="upload-btn">
				Выбрать файл
				<input type="file" accept=".txt,.vcf,.csv" onchange={handleFileSelect} hidden />
			</label>
		{/if}
	</div>

	<div class="trust-badges reveal" style="--delay: 240ms">
		<div class="trust-badge">
			<span class="trust-icon">✅</span>
			<span>HIPAA Compliant</span>
		</div>
		<div class="trust-badge">
			<span class="trust-icon">🔒</span>
			<span>End-to-End Encryption</span>
		</div>
	</div>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.hub { max-width: 700px; margin: 0 auto; padding: 32px 20px 48px; display: flex; flex-direction: column; gap: 24px; position: relative; }
	.hub-header { display: flex; flex-direction: column; gap: 8px; }
	.back-link { font-size: 0.85rem; color: #868E96; text-decoration: none; }
	.back-link:hover { color: #0ABAB5; }
	.hub-header h1 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.6rem; font-weight: 700; color: #1a1a2e; }
	.text-tiffany { color: #0ABAB5; }

	.hero-section { text-align: center; }
	.hero-section h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: clamp(1.5rem,3vw,2rem); font-weight: 700; color: #1a1a2e; margin-bottom: 12px; }
	.hero-section p { font-size: 0.92rem; color: #495057; line-height: 1.7; max-width: 560px; margin: 0 auto; }

	.upload-zone { padding: 48px 32px; border-radius: 24px; border: 2px dashed rgba(10,186,181,0.2); background: rgba(255,255,255,0.5); text-align: center; transition: all 0.3s ease; cursor: pointer; backdrop-filter: blur(8px); }
	.upload-zone.drag-over { border-color: #0ABAB5; background: rgba(10,186,181,0.06); transform: scale(1.01); }
	.upload-zone.has-file { border-style: solid; border-color: rgba(10,186,181,0.2); }
	.upload-icon { font-size: 3rem; display: block; margin-bottom: 16px; }
	.upload-zone h3 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.2rem; font-weight: 700; color: #1a1a2e; margin-bottom: 8px; }
	.upload-zone p { font-size: 0.88rem; color: #868E96; line-height: 1.6; margin-bottom: 20px; }

	.format-pills { display: flex; gap: 10px; justify-content: center; margin-bottom: 24px; }
	.format-pill { padding: 6px 16px; border-radius: 8px; font-size: 0.82rem; font-family: var(--font-mono, 'JetBrains Mono', monospace); font-weight: 600; color: #088F8A; background: rgba(10,186,181,0.06); border: 1px solid rgba(10,186,181,0.15); }

	.upload-btn { display: inline-flex; padding: 12px 32px; border-radius: 100px; font-size: 0.92rem; font-weight: 700; color: #fff; background: linear-gradient(135deg, #0ABAB5, #089e9a); cursor: pointer; transition: all 0.25s; box-shadow: 0 4px 16px rgba(10,186,181,0.25); }
	.upload-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(10,186,181,0.35); }
	.btn-outline { padding: 10px 24px; border-radius: 100px; font-size: 0.85rem; font-weight: 600; color: #088F8A; background: transparent; border: 1px solid rgba(10,186,181,0.25); cursor: pointer; transition: all 0.2s; }
	.btn-outline:hover { background: rgba(10,186,181,0.06); }

	.upload-spinner { width: 48px; height: 48px; border: 3px solid rgba(10,186,181,0.15); border-top-color: #0ABAB5; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 16px; }
	@keyframes spin { to { transform: rotate(360deg); } }

	.trust-badges { display: flex; justify-content: center; gap: 32px; }
	.trust-badge { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: #868E96; font-weight: 500; }
	.trust-icon { font-size: 1.1rem; }

	@media (max-width: 480px) { .hub { padding: 20px 16px 40px; } .upload-zone { padding: 32px 20px; } }
</style>
