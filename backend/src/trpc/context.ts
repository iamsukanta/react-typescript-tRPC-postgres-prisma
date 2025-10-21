import { prisma } from '../prisma';
export async function createContext({ req, res }: { req: any; res: any }) {
  return { prisma, req, res };
}
export type Context = ReturnType<typeof createContext> extends Promise<infer R> ? R : never;
