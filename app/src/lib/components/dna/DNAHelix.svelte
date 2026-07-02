<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;
	let animId: number;
	let mouseX = 0.5;
	let mouseY = 0.5;

	function handleMouseMove(e: MouseEvent) {
		mouseX = e.clientX / window.innerWidth;
		mouseY = e.clientY / window.innerHeight;
	}

	onMount(() => {
		const ctx = canvas.getContext('2d')!;
		let width: number;
		let height: number;
		let time = 0;

		// Richer colors for light background
		const baseColors = ['#089E9A', '#E85D5D', '#5B4BD5', '#E6C235'];

		// Particle system
		const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string; life: number }[] = [];
		for (let i = 0; i < 60; i++) {
			particles.push({
				x: Math.random(), y: Math.random(),
				vx: (Math.random() - 0.5) * 0.0008,
				vy: (Math.random() - 0.5) * 0.0008,
				size: Math.random() * 3 + 0.5,
				color: baseColors[i % 4],
				life: Math.random() * Math.PI * 2
			});
		}

		function resize() {
			const rect = canvas.parentElement!.getBoundingClientRect();
			width = rect.width;
			height = rect.height;
			canvas.width = width * devicePixelRatio;
			canvas.height = height * devicePixelRatio;
			ctx.scale(devicePixelRatio, devicePixelRatio);
		}

		function draw() {
			ctx.clearRect(0, 0, width, height);

			// Mouse parallax offset
			const parallaxX = (mouseX - 0.5) * 60;
			const parallaxY = (mouseY - 0.5) * 40;

			const centerX = width / 2 + parallaxX;
			const centerY = height / 2 + parallaxY * 0.3;
			const helixRadius = Math.min(width, height) * 0.18;
			const numPairs = 30;
			const verticalSpread = height * 0.8;
			const startY = centerY - verticalSpread / 2;

			// Ambient glow behind helix — softer for light bg
			const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, helixRadius * 3);
			grad.addColorStop(0, 'rgba(10, 186, 181, 0.06)');
			grad.addColorStop(0.5, 'rgba(108, 92, 231, 0.03)');
			grad.addColorStop(1, 'transparent');
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, width, height);

			const strand1: { x: number; y: number; depth: number }[] = [];
			const strand2: { x: number; y: number; depth: number }[] = [];

			// Collect points with depth sorting
			for (let i = 0; i < numPairs; i++) {
				const t = i / numPairs;
				const angle = t * Math.PI * 5 + time;
				const y = startY + t * verticalSpread;
				const cos = Math.cos(angle);
				const sin = Math.sin(angle);

				strand1.push({ x: centerX + cos * helixRadius, y, depth: sin });
				strand2.push({ x: centerX - cos * helixRadius, y, depth: -sin });
			}

			// Draw connections (back ones first for depth)
			for (let i = 0; i < numPairs; i++) {
				const s1 = strand1[i];
				const s2 = strand2[i];
				const backDepth = Math.min(s1.depth, s2.depth);

				const lineGrad = ctx.createLinearGradient(s1.x, s1.y, s2.x, s2.y);
				const c1 = baseColors[i % 4];
				const c2 = baseColors[(i + 2) % 4];
				const alpha = 0.12 + Math.abs(backDepth) * 0.25;
				lineGrad.addColorStop(0, c1);
				lineGrad.addColorStop(1, c2);

				ctx.beginPath();
				ctx.moveTo(s1.x, s1.y);
				ctx.lineTo(s2.x, s2.y);
				ctx.strokeStyle = lineGrad;
				ctx.globalAlpha = alpha;
				ctx.lineWidth = 1 + Math.abs(backDepth) * 1.5;
				ctx.stroke();
				ctx.globalAlpha = 1;
			}

			// Draw strand curves with glow
			for (const [idx, strand] of [strand1, strand2].entries()) {
				// Glow pass — slightly stronger for light bg
				ctx.beginPath();
				ctx.moveTo(strand[0].x, strand[0].y);
				for (let i = 1; i < strand.length - 1; i++) {
					const cpX = (strand[i].x + strand[i + 1].x) / 2;
					const cpY = (strand[i].y + strand[i + 1].y) / 2;
					ctx.quadraticCurveTo(strand[i].x, strand[i].y, cpX, cpY);
				}
				ctx.strokeStyle = idx === 0 ? 'rgba(8, 158, 154, 0.18)' : 'rgba(91, 75, 213, 0.18)';
				ctx.lineWidth = 10;
				ctx.stroke();

				// Sharp pass — more opaque for light bg
				ctx.beginPath();
				ctx.moveTo(strand[0].x, strand[0].y);
				for (let i = 1; i < strand.length - 1; i++) {
					const cpX = (strand[i].x + strand[i + 1].x) / 2;
					const cpY = (strand[i].y + strand[i + 1].y) / 2;
					ctx.quadraticCurveTo(strand[i].x, strand[i].y, cpX, cpY);
				}
				ctx.strokeStyle = idx === 0 ? 'rgba(8, 158, 154, 0.7)' : 'rgba(91, 75, 213, 0.6)';
				ctx.lineWidth = 2.5;
				ctx.stroke();
			}

			// Draw base nodes with glow
			for (let i = 0; i < numPairs; i++) {
				for (const [sIdx, s] of [strand1[i], strand2[i]].entries()) {
					const absDepth = Math.abs(s.depth);
					const nodeSize = 2 + absDepth * 5;
					const color = baseColors[(i + sIdx * 2) % 4];
					const pulse = 0.7 + Math.sin(time * 2 + i * 0.5) * 0.3;

					// Outer glow
					ctx.beginPath();
					ctx.arc(s.x, s.y, nodeSize + 8, 0, Math.PI * 2);
					ctx.fillStyle = color;
					ctx.globalAlpha = absDepth * 0.12 * pulse;
					ctx.fill();

					// Inner glow
					ctx.beginPath();
					ctx.arc(s.x, s.y, nodeSize + 3, 0, Math.PI * 2);
					ctx.fillStyle = color;
					ctx.globalAlpha = absDepth * 0.25 * pulse;
					ctx.fill();

					// Core
					ctx.beginPath();
					ctx.arc(s.x, s.y, nodeSize, 0, Math.PI * 2);
					ctx.fillStyle = color;
					ctx.globalAlpha = 0.4 + absDepth * 0.6;
					ctx.fill();
				}
			}
			ctx.globalAlpha = 1;

			// Floating particles
			for (const p of particles) {
				p.x += p.vx;
				p.y += p.vy;
				p.life += 0.01;

				if (p.x < -0.05) p.x = 1.05;
				if (p.x > 1.05) p.x = -0.05;
				if (p.y < -0.05) p.y = 1.05;
				if (p.y > 1.05) p.y = -0.05;

				p.vx += (mouseX - p.x) * 0.00002;
				p.vy += (mouseY - p.y) * 0.00002;

				const px = p.x * width;
				const py = p.y * height;
				const pAlpha = 0.2 + Math.sin(p.life) * 0.15;
				const pSize = p.size * (0.8 + Math.sin(p.life * 1.5) * 0.4);

				// Glow
				ctx.beginPath();
				ctx.arc(px, py, pSize + 4, 0, Math.PI * 2);
				ctx.fillStyle = p.color;
				ctx.globalAlpha = pAlpha * 0.25;
				ctx.fill();

				// Core
				ctx.beginPath();
				ctx.arc(px, py, pSize, 0, Math.PI * 2);
				ctx.fillStyle = p.color;
				ctx.globalAlpha = pAlpha;
				ctx.fill();
			}
			ctx.globalAlpha = 1;

			// Connect nearby particles
			for (let i = 0; i < particles.length; i++) {
				for (let j = i + 1; j < particles.length; j++) {
					const dx = (particles[i].x - particles[j].x) * width;
					const dy = (particles[i].y - particles[j].y) * height;
					const dist = Math.sqrt(dx * dx + dy * dy);
					if (dist < 120) {
						ctx.beginPath();
						ctx.moveTo(particles[i].x * width, particles[i].y * height);
						ctx.lineTo(particles[j].x * width, particles[j].y * height);
						ctx.strokeStyle = 'rgba(8, 158, 154, 0.07)';
						ctx.lineWidth = 0.5;
						ctx.stroke();
					}
				}
			}

			time += 0.006;
			animId = requestAnimationFrame(draw);
		}

		resize();
		draw();
		window.addEventListener('resize', resize);
		window.addEventListener('mousemove', handleMouseMove);

		return () => {
			cancelAnimationFrame(animId);
			window.removeEventListener('resize', resize);
			window.removeEventListener('mousemove', handleMouseMove);
		};
	});
</script>

<div class="dna-container">
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.dna-container {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	canvas {
		width: 100%;
		height: 100%;
	}
</style>
