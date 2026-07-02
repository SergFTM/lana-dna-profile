import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { verifyPassword, createToken, setSessionCookie } from '$lib/server/auth';

export const POST: RequestHandler = async ({ request, cookies }) => {
	const { email, password } = await request.json();

	if (!email || !password) {
		return json({ error: 'Email и пароль обязательны' }, { status: 400 });
	}

	const user = await prisma.user.findUnique({ where: { email } });
	if (!user) {
		return json({ error: 'Неверный email или пароль' }, { status: 401 });
	}

	const valid = await verifyPassword(password, user.passwordHash);
	if (!valid) {
		return json({ error: 'Неверный email или пароль' }, { status: 401 });
	}

	const token = createToken(user.id, user.role);
	setSessionCookie(cookies, token);

	return json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
};
