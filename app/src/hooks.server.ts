import type { Handle } from '@sveltejs/kit';
import { prisma } from '$lib/server/db';
import { getSessionCookie, verifyToken } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	const token = getSessionCookie(event.cookies);

	if (token) {
		const payload = verifyToken(token);
		if (payload) {
			const user = await prisma.user.findUnique({
				where: { id: payload.userId },
				select: {
					id: true,
					email: true,
					name: true,
					role: true,
					locale: true,
					theme: true,
					avatarUrl: true
				}
			});
			event.locals.user = user;
		} else {
			event.locals.user = null;
		}
	} else {
		event.locals.user = null;
	}

	return resolve(event);
};
