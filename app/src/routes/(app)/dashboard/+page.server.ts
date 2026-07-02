import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user!;

	const geneticProfile = await prisma.geneticProfile.findUnique({
		where: { userId: user.id }
	});

	const orders = await prisma.order.findMany({
		where: { userId: user.id },
		include: { kit: true },
		orderBy: { createdAt: 'desc' },
		take: 1
	});

	return {
		user,
		geneticProfile: geneticProfile
			? {
					...geneticProfile,
					genotypes: JSON.parse(geneticProfile.genotypes),
					scores: JSON.parse(geneticProfile.scores),
					alerts: JSON.parse(geneticProfile.alerts)
				}
			: null,
		latestOrder: orders[0] ?? null
	};
};
