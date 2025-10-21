import { z } from 'zod';
import { router, publicProcedure } from '../trpcHelpers';

export const userRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return ctx.prisma.user.findMany({ orderBy: { id: 'asc' }});
  }),
  create: publicProcedure.input(z.object({ email: z.string().email(), name: z.string().optional() })).mutation(async ({ input, ctx }) => {
    return ctx.prisma.user.create({ data: input });
  })
});
