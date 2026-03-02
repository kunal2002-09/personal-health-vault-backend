import prisma from "../../lib/prisma";

export const allergyRepository = {
  create: (data: { userId: string; label: string }) => prisma.allergy.create({ data }),
  list: (userId: string) =>
    prisma.allergy.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
};
