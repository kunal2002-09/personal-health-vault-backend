export type SavedFile = {
  fileKey: string;
  sizeBytes: number;
  mimeType: string;
};

export interface StorageProvider {
  save(params: {
    buffer: Buffer;
    userId: string;
    originalName: string;
    mimeType: string;
  }): Promise<SavedFile>;
  read(fileKey: string): Promise<Buffer>;
  delete(fileKey: string): Promise<void>;
}
