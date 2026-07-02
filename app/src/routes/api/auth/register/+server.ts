import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { hashPassword, createToken, setSessionCookie } from '$lib/server/auth';

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		const { email, password, name } = await request.json();

		if (!email || !password || !name) {
			return json({ error: 'Все поля обязательны' }, { status: 400 });
		}

		if (password.length < 6) {
			return json({ error: 'Пароль должен быть не менее 6 символов' }, { status: 400 });
		}

		const existing = await prisma.user.findUnique({ where: { email } });
		if (existing) {
			return json({ error: 'Пользователь с таким email уже существует' }, { status: 409 });
		}

		const passwordHash = await hashPassword(password);
		const user = await prisma.user.create({
			data: { email, passwordHash, name }
		});

		const token = createToken(user.id, user.role);
		setSessionCookie(cookies, token);

		return json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
	} catch (err) {
		console.error('Register error:', err);
		return json({ error: String(err) }, { status: 500 });
	}
};
