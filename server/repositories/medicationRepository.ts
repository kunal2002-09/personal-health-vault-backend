import prisma from "../../lib/prisma";

export const medicationRepository = {
  create: (data: {
    userId: string;
    name: string;
    dose?: string;
    frequency?: string;
    startDate?: Date;
    endDate?: Date;
  }) => prisma.medication.create({ data }),
  list: (userId: string) =>
    prisma.medication.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
};
