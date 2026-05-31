import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db/db';
import { task } from '$lib/server/db/schema';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	const database = db(platform?.env?.DB);

	const tasks = await database.select().from(task);

	return { tasks };
};

export const actions: Actions = {
	default: async ({ platform, request }) => {
		const database = db(platform?.env?.DB);

		const data = await request.formData();
		const title = data.get('title')?.toString().trim();
		const priority = Number(data.get('priority') ?? 1);

		if (!title || title.length < 1) {
			return fail(400, { title, priority, error: 'Title is required' });
		}

		if (priority < 1 || priority > 5) {
			return fail(400, { title, priority, error: 'Priority must be between 1 and 5' });
		}

		await database.insert(task).values({ title, priority });

		return { success: true };
	}
};
