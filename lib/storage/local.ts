import { mkdir, readFile, rm, writeFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { SavedFile, StorageProvider } from "./storage";

const basePath = process.env.FILE_STORAGE_PATH || "./storage";

const ensureDir = async (dir: string) => {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
};

export class LocalStorageProvider implements StorageProvider {
  async save({
    buffer,
    userId,
    originalName,
    mimeType,
  }: {
    buffer: Buffer;
    userId: string;
    originalName: string;
    mimeType: string;
  }): Promise<SavedFile> {
    const userDir = path.join(basePath, userId);
    await ensureDir(userDir);
    const ext = path.extname(originalName || "") || "";
    const fileKey = path.join(userId, `${randomUUID()}${ext}`);
    const absolutePath = path.join(basePath, fileKey);
    await writeFile(absolutePath, buffer);
    return { fileKey, sizeBytes: buffer.byteLength, mimeType };
  }

  async read(fileKey: string) {
    const absolutePath = path.join(basePath, fileKey);
    return readFile(absolutePath);
  }

  async delete(fileKey: string) {
    const absolutePath = path.join(basePath, fileKey);
    await rm(absolutePath, { force: true });
  }
}

export const localStorageProvider = new LocalStorageProvider();
