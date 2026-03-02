import { RecordType } from "@prisma/client";
import prisma from "../../lib/prisma";

type Filter = {
  type?: RecordType;
  from?: Date;
  to?: Date;
};

export const recordRepository = {
  create: (data: {
    userId: string;
    title: string;
    type: RecordType;
    dateOfRecord: Date;
    notes?: string;
    fileKey: string;
    mimeType: string;
    sizeBytes: number;
  }) => prisma.medicalRecord.create({ data }),

  list: (userId: string, filter: Filter) =>
    prisma.medicalRecord.findMany({
      where: {
        userId,
        type: filter.type,
        dateOfRecord: {
          gte: filter.from,
          lte: filter.to,
        },
      },
      orderBy: { dateOfRecord: "desc" },
    }),

  findById: (id: string, userId: string) =>
    prisma.medicalRecord.findFirst({ where: { id, userId } }),

  recent: (userId: string, limit = 5) =>
    prisma.medicalRecord.findMany({
      where: { userId },
      orderBy: { dateOfRecord: "desc" },
      take: limit,
    }),
};
