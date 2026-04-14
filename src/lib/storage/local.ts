import { writeFile, unlink, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import type { StorageProvider } from "./index";

export class LocalStorageProvider implements StorageProvider {
  private baseDir: string;
  private publicUrl: string;

  constructor() {
    this.baseDir = process.env.LOCAL_BLOB_DIR || "./data";
    this.publicUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  }

  async upload(
    key: string,
    buffer: Buffer,
    _contentType: string
  ): Promise<string> {
    const filePath = path.join(this.baseDir, key);
    const dir = path.dirname(filePath);

    if (!existsSync(dir)) {
      await mkdir(dir, { recursive: true });
    }

    await writeFile(filePath, buffer);
    return this.getUrl(key);
  }

  getUrl(key: string): string {
    return `${this.publicUrl}/api/files/${key}`;
  }

  async delete(key: string): Promise<void> {
    const filePath = path.join(this.baseDir, key);
    try {
      await unlink(filePath);
    } catch {
      // File may not exist
    }
  }
}
