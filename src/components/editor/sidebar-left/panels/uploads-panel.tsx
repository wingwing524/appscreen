"use client";

import { useRef, useState } from "react";
import { Upload, ImagePlus } from "lucide-react";
import { useEditorStore } from "@/stores/editor-store";

export function UploadsPanel() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addLayer } = useEditorStore();

  function handleUploadClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setUploadedImages((prev) => [dataUrl, ...prev]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input so re-uploading same file works
    e.target.value = "";
  }

  function handleImageClick(imageUrl: string) {
    addLayer("image", { imageUrl, clipToDevice: true });
  }

  return (
    <div className="flex flex-col gap-3 p-3">
      <h3 className="text-xs font-semibold text-gray-300">
        Upload Project Assets
      </h3>

      {/* Upload button */}
      <button
        onClick={handleUploadClick}
        className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-white/10 bg-white/5 px-3 py-4 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:border-white/20"
      >
        <Upload className="h-4 w-4" />
        Upload
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Helper text */}
      <p className="text-[11px] leading-relaxed text-gray-400">
        Select a device to fit your screenshot inside the device
      </p>

      {/* Uploaded images grid */}
      {uploadedImages.length > 0 ? (
        <div className="grid grid-cols-2 gap-2">
          {uploadedImages.map((dataUrl, i) => (
            <button
              key={i}
              onClick={() => handleImageClick(dataUrl)}
              className="group overflow-hidden rounded-lg border border-white/10 transition-colors hover:border-white/20"
            >
              <img
                src={dataUrl}
                alt={`Upload ${i + 1}`}
                className="aspect-square w-full object-cover"
                draggable={false}
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-white/10 py-8 text-center">
          <ImagePlus className="h-8 w-8 text-gray-500" />
          <p className="text-xs text-gray-500">No uploads yet</p>
        </div>
      )}
    </div>
  );
}
