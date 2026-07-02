<script lang="ts">
	import { onMount } from 'svelte';

	let activeTab = $state('overview');

	const kpis = [
		{ label: 'Total Revenue', value: '$1.2M', change: '+8.5%', icon: '💰' },
		{ label: 'Active Kits', value: '1,245', change: '+2.3%', icon: '🧬' },
		{ label: 'Pending Consults', value: '38', change: '-5%', icon: '📅' },
		{ label: 'Lab Efficiency', value: '94%', change: '+1.4%', icon: '🔬' }
	];

	const recentKits = [
		{ id: 'KIT-2024-004', client: 'David K.', product: 'MyExpert', status: 'In Transit', lab: 'Courier Vehicle 42' },
		{ id: 'KIT-2024-005', client: 'Olivia R.', product: 'MyWellness', status: 'Quality Control', lab: 'Lab Center B - QC' },
		{ id: 'KIT-2024-006', client: 'James P.', product: 'MyExpert', status: 'Analysis', lab: 'Server Cluster Alpha' },
		{ id: 'KIT-2024-007', client: 'Sophia M.', product: 'MyExpress', status: 'Report Generation', lab: 'Final Review' },
		{ id: 'KIT-2024-008', client: 'Lucas G.', product: 'MyWellness', status: 'Received', lab: 'Intake Station 3' }
	];

	const experts = [
		{ name: 'Д-р Светлана К.', spec: 'Нутригеномика', clients: 42, rating: 4.9, efficiency: 96 },
		{ name: 'Д-р Маркус В.', spec: 'Нейрогеномика', clients: 35, rating: 4.7, efficiency: 91 },
		{ name: 'Д-р Елена Р.', spec: 'Дерматогенетика', clients: 58, rating: 4.8, efficiency: 94 }
	];

	const navItems = [
		{ id: 'overview', label: 'Overview', icon: '📊' },
		{ id: 'clients', label: 'Clients & Risks', icon: '👥' },
		{ id: 'lab', label: 'Lab Logistics', icon: '🔬' },
		{ id: 'financials', label: 'Financials', icon: '💰' },
		{ id: 'settings', label: 'Settings', icon: '⚙️' }
	];

	function getStatusColor(s: string) {
		if (s === 'Received' || s === 'In Transit') return '#0ABAB5';
		if (s === 'Analysis' || s === 'Quality Control') return '#FFD93D';
		return '#6C5CE7';
	}

	onMount(() => {
		const obs = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }, { threshold: 0.1 });
		document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
		return () => obs.disconnect();
	});
</script>

<svelte:head><title>Admin — LANA DNA Profile</title></svelte:head>

<div class="admin">
	<!-- Sidebar -->
	<aside class="admin-sidebar">
		<div class="admin-logo">
			<span class="logo-icon">🧬</span>
			<span class="logo-text">DNA Executive</span>
		</div>
		<nav class="admin-nav">
			{#each navItems as item}
				<button class="nav-item" class:active={activeTab === item.id} onclick={() => activeTab = item.id}>
					<span>{item.icon}</span>
					<span>{item.label}</span>
				</button>
			{/each}
		</nav>
		<div class="admin-user">
			<div class="user-avatar">AU</div>
			<div>
				<div class="user-name">Admin User</div>
				<div class="user-role">Super Admin</div>
			</div>
		</div>
	</aside>

	<!-- Main -->
	<main class="admin-main">
		<div class="admin-topbar reveal">
			<input type="text" class="admin-search" placeholder="Search patients, kits, or reports..." />
		</div>

		<!-- KPIs -->
		<div class="kpi-grid reveal" style="--delay: 80ms">
			{#each kpis as kpi}
				<div class="kpi-card">
					<div class="kpi-header">
						<span class="kpi-icon">{kpi.icon}</span>
						<span class="kpi-change" class:positive={kpi.change.startsWith('+')}>{kpi.change}</span>
					</div>
					<div class="kpi-label">{kpi.label}</div>
					<div class="kpi-value">{kpi.value}</div>
				</div>
			{/each}
		</div>

		<!-- Kits Table -->
		<section class="admin-card reveal" style="--delay: 160ms">
			<h2>Recent Kit Activity</h2>
			<div class="table-wrap">
				<table>
					<thead>
						<tr><th>Kit ID</th><th>Client</th><th>Product</th><th>Status</th><th>Lab / Location</th></tr>
					</thead>
					<tbody>
						{#each recentKits as kit}
							<tr>
								<td class="cell-mono">{kit.id}</td>
								<td>{kit.client}</td>
								<td><span class="product-badge">{kit.product}</span></td>
								<td><span class="status-dot" style="background: {getStatusColor(kit.status)}"></span> {kit.status}</td>
								<td class="cell-muted">{kit.lab}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<!-- Experts -->
		<section class="admin-card reveal" style="--delay: 240ms">
			<h2>Expert Efficiency & Feedback</h2>
			<div class="experts-grid">
				{#each experts as exp}
					<div class="expert-card">
						<h3>{exp.name}</h3>
						<p class="expert-spec">{exp.spec}</p>
						<div class="expert-stats">
							<div class="expert-stat"><span class="stat-label">Clients</span><span class="stat-value">{exp.clients}</span></div>
							<div class="expert-stat"><span class="stat-label">Rating</span><span class="stat-value">★ {exp.rating}</span></div>
							<div class="expert-stat"><span class="stat-label">Efficiency</span>
								<div class="eff-bar"><div class="eff-fill" style="width: {exp.efficiency}%"></div></div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</main>
</div>

<style>
	:global(.reveal) { opacity: 0; transform: translateY(24px); transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1); transition-delay: var(--delay, 0ms); }
	:global(.reveal.revealed) { opacity: 1; transform: translateY(0); }

	.admin { display: grid; grid-template-columns: 220px 1fr; min-height: calc(100vh - 120px); background: #0d1117; color: #e6edf3; }

	/* Sidebar */
	.admin-sidebar { background: #161b22; padding: 24px 16px; display: flex; flex-direction: column; border-right: 1px solid rgba(255,255,255,0.06); }
	.admin-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 32px; padding: 0 8px; }
	.logo-icon { font-size: 1.5rem; }
	.logo-text { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1rem; font-weight: 700; color: #fff; }
	.admin-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
	.nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 10px; font-size: 0.85rem; color: rgba(255,255,255,0.5); background: transparent; border: none; cursor: pointer; text-align: left; width: 100%; transition: all 0.2s; }
	.nav-item:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.04); }
	.nav-item.active { color: #0ABAB5; background: rgba(10,186,181,0.08); }
	.admin-user { display: flex; align-items: center; gap: 10px; padding: 16px 8px; border-top: 1px solid rgba(255,255,255,0.06); margin-top: 16px; }
	.user-avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #0ABAB5, #6C5CE7); color: #fff; font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; justify-content: center; }
	.user-name { font-size: 0.82rem; font-weight: 600; color: #fff; }
	.user-role { font-size: 0.7rem; color: rgba(255,255,255,0.4); }

	/* Main */
	.admin-main { padding: 24px; display: flex; flex-direction: column; gap: 20px; overflow-y: auto; }
	.admin-topbar { display: flex; align-items: center; }
	.admin-search { flex: 1; padding: 10px 16px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.04); color: #e6edf3; font-size: 0.85rem; outline: none; }
	.admin-search:focus { border-color: rgba(10,186,181,0.3); }

	/* KPIs */
	.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
	.kpi-card { padding: 20px; border-radius: 16px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); }
	.kpi-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
	.kpi-icon { font-size: 1.3rem; }
	.kpi-change { font-size: 0.72rem; font-weight: 700; color: #FF6B6B; }
	.kpi-change.positive { color: #00B894; }
	.kpi-label { font-size: 0.72rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
	.kpi-value { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1.6rem; font-weight: 700; color: #fff; }

	/* Cards */
	.admin-card { padding: 24px; border-radius: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); }
	.admin-card h2 { font-family: var(--font-heading, 'Outfit', sans-serif); font-size: 1rem; font-weight: 700; color: #fff; margin-bottom: 16px; }

	/* Table */
	.table-wrap { overflow-x: auto; }
	table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
	th { text-align: left; padding: 10px 12px; color: rgba(255,255,255,0.4); font-weight: 600; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid rgba(255,255,255,0.06); }
	td { padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.04); color: rgba(255,255,255,0.7); }
	.cell-mono { font-family: var(--font-mono, 'JetBrains Mono', monospace); color: rgba(255,255,255,0.5); font-size: 0.78rem; }
	.cell-muted { color: rgba(255,255,255,0.35); font-size: 0.78rem; }
	.product-badge { padding: 3px 10px; border-radius: 6px; font-size: 0.72rem; font-weight: 700; background: rgba(10,186,181,0.1); color: #0ABAB5; }
	.status-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }

	/* Experts */
	.experts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
	.expert-card { padding: 20px; border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); }
	.expert-card h3 { font-size: 0.92rem; font-weight: 700; color: #fff; margin-bottom: 2px; }
	.expert-spec { font-size: 0.78rem; color: #0ABAB5; margin-bottom: 14px; }
	.expert-stats { display: flex; flex-direction: column; gap: 8px; }
	.expert-stat { display: flex; justify-content: space-between; align-items: center; }
	.stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.4); }
	.stat-value { font-size: 0.82rem; font-weight: 700; color: rgba(255,255,255,0.8); }
	.eff-bar { width: 80px; height: 4px; background: rgba(255,255,255,0.08); border-radius: 100px; overflow: hidden; }
	.eff-fill { height: 100%; background: #0ABAB5; border-radius: 100px; }

	@media (max-width: 768px) {
		.admin { grid-template-columns: 1fr; }
		.admin-sidebar { display: none; }
		.kpi-grid { grid-template-columns: repeat(2, 1fr); }
	}
</style>
