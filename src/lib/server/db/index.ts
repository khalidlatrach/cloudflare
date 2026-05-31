import { db } from './db';

export function getDb(d1: unknown) {
	return db(d1 as any);
}

export { db } from './db';
export * from './schema';
