import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

export const db = (d1: unknown) => drizzle(d1 as any, { schema });
