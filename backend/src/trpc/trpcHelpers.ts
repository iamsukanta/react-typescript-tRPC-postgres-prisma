import * as trpc from '@trpc/server';
import type { Context } from './context';

export const router = trpc.router<Context>();
export const publicProcedure = trpc.procedure;
