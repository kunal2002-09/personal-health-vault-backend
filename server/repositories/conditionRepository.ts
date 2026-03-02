import prisma from "../../lib/prisma";

export const conditionRepository = {
  create: (data: { userId: string; name: string; sinceDate?: Date }) =>
    prisma.condition.create({ data }),
  list: (userId: string) =>
    prisma.condition.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
};
