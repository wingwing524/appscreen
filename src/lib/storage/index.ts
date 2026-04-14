import { LocalStorageProvider } from "./local";
import { S3StorageProvider } from "./s3";

export interface StorageProvider {
  upload(key: string, buffer: Buffer, contentType: string): Promise<string>;
  getUrl(key: string): string;
  delete(key: string): Promise<void>;
}

export function getStorageProvider(): StorageProvider {
  const provider = process.env.BLOB_STORAGE_PROVIDER || "local";

  if (provider === "s3") {
    return new S3StorageProvider();
  }

  return new LocalStorageProvider();
}
