declare global {
	namespace App {
		interface Locals {
			user: {
				id: string;
				email: string;
				name: string;
				role: string;
				locale: string;
				theme: string;
				avatarUrl: string | null;
			} | null;
		}
	}
}

export {};
