import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { Cookies } from '@sveltejs/kit';

const JWT_SECRET = process.env.JWT_SECRET || 'lana-dna-dev-secret-change-in-prod';
const COOKIE_NAME = 'lana_session';

export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

export function createToken(userId: string, role: string): string {
	return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: string; role: string } | null {
	try {
		return jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
	} catch {
		return null;
	}
}

export function setSessionCookie(cookies: Cookies, token: string) {
	cookies.set(COOKIE_NAME, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: 60 * 60 * 24 * 7 // 7 days
	});
}

export function getSessionCookie(cookies: Cookies): string | undefined {
	return cookies.get(COOKIE_NAME);
}

export function clearSessionCookie(cookies: Cookies) {
	cookies.delete(COOKIE_NAME, { path: '/' });
}
