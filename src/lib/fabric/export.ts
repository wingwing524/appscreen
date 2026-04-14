import type { Canvas } from "fabric";
import type { ExportPreset } from "@/types/editor";
import JSZip from "jszip";

interface ExportOptions {
  format: "png" | "jpeg";
  quality: number;
}

export function exportSingleImage(
  canvas: Canvas,
  preset: ExportPreset,
  options: ExportOptions = { format: "png", quality: 1 }
): string {
  const currentWidth = canvas.getWidth();
  const multiplier = preset.width / currentWidth;

  return canvas.toDataURL({
    format: options.format,
    quality: options.quality,
    multiplier,
  });
}

export async function exportMultipleImages(
  canvas: Canvas,
  presets: ExportPreset[],
  options: ExportOptions = { format: "png", quality: 1 }
): Promise<Blob> {
  const zip = new JSZip();

  for (const preset of presets) {
    const dataUrl = exportSingleImage(canvas, preset, options);
    const base64 = dataUrl.split(",")[1];
    const ext = options.format === "jpeg" ? "jpg" : "png";
    const filename = `${preset.slug}_${preset.width}x${preset.height}.${ext}`;
    zip.file(filename, base64, { base64: true });
  }

  return zip.generateAsync({ type: "blob" });
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
