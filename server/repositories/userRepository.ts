import prisma from "../../lib/prisma";

export const userRepository = {
  create: (params: { email: string; passwordHash: string }) =>
    prisma.user.create({ data: params }),
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  findById: (id: string) => prisma.user.findUnique({ where: { id } }),
};
