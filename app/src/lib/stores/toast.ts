import { writable } from 'svelte/store';

export interface Toast {
	id: number;
	message: string;
	type: 'success' | 'error' | 'info';
}

let nextId = 0;

function createToastStore() {
	const { subscribe, update } = writable<Toast[]>([]);

	return {
		subscribe,
		push(message: string, type: Toast['type'] = 'info', duration = 3500) {
			const id = nextId++;
			update((toasts) => [...toasts, { id, message, type }]);
			setTimeout(() => {
				update((toasts) => toasts.filter((t) => t.id !== id));
			}, duration);
		},
		success(message: string) { this.push(message, 'success'); },
		error(message: string) { this.push(message, 'error', 5000); },
		info(message: string) { this.push(message, 'info'); }
	};
}

export const toast = createToastStore();
