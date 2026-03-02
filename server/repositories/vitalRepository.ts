import prisma from "../../lib/prisma";
import { VitalType } from "@prisma/client";

export const vitalRepository = {
  create: (data: { userId: string; type: VitalType; valueText: string; measuredAt: Date }) =>
    prisma.vital.create({ data }),
  list: (userId: string) =>
    prisma.vital.findMany({ where: { userId }, orderBy: { measuredAt: "desc" } }),
  latestByType: (userId: string) =>
    prisma.vital.groupBy({
      by: ["type"],
      where: { userId },
      _max: { measuredAt: true },
    }),
};
