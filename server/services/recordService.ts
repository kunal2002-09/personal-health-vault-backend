import { RecordType } from "@prisma/client";
import { localStorageProvider } from "../../lib/storage/local";
import { recordRepository } from "../repositories/recordRepository";

export type RecordFilters = {
  type?: RecordType;
  from?: Date;
  to?: Date;
};

export const recordService = {
  upload: async (params: {
    userId: string;
    title: string;
    type: RecordType;
    dateOfRecord: Date;
    notes?: string;
    fileBuffer: Buffer;
    mimeType: string;
    originalName: string;
  }) => {
    const saved = await localStorageProvider.save({
      buffer: params.fileBuffer,
      userId: params.userId,
      originalName: params.originalName,
      mimeType: params.mimeType,
    });

    return recordRepository.create({
      userId: params.userId,
      title: params.title,
      type: params.type,
      dateOfRecord: params.dateOfRecord,
      notes: params.notes,
      fileKey: saved.fileKey,
      mimeType: saved.mimeType,
      sizeBytes: saved.sizeBytes,
    });
  },

  list: (userId: string, filters: RecordFilters) => recordRepository.list(userId, filters),
  findById: (id: string, userId: string) => recordRepository.findById(id, userId),
  recent: (userId: string, limit?: number) => recordRepository.recent(userId, limit),
};
