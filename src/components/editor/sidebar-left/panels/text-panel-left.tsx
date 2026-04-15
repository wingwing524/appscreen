"use client";

import { toast } from "sonner";
import { Plus, Upload, Globe } from "lucide-react";
import { useEditorStore } from "@/stores/editor-store";
import { LAYER_MULTIPLICITY } from "@/lib/editor/types";
import { useState } from "react";

const LANGUAGES = [
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "zh", label: "Chinese" },
  { code: "pt", label: "Portuguese" },
  { code: "ar", label: "Arabic" },
];

export function TextPanelLeft() {
  const { addLayer, getActiveSlide } = useEditorStore();
  const [selectedLang, setSelectedLang] = useState("es");

  function handleAddText() {
    const slide = getActiveSlide();
    if (!slide) return;

    if (LAYER_MULTIPLICITY.text === "single") {
      const existing = slide.layers.find((l) => l.type === "text");
      if (existing) {
        toast.info("Text layer already exists on this slide");
        return;
      }
    }

    addLayer("text");
  }

  function handleTranslate() {
    toast("Coming soon", {
      description: "AI-powered translation will be available in a future update.",
    });
  }

  function handleUploadFont() {
    toast("Coming soon", {
      description: "Custom font uploads will be available in a future update.",
    });
  }

  return (
    <div className="flex flex-col gap-4 p-3">
      {/* Add Text button */}
      <button
        onClick={handleAddText}
        className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
      >
        <Plus className="h-4 w-4" />
        Add Text
      </button>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Translate section */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-300">
          <Globe className="h-3.5 w-3.5" />
          Translate
        </div>
        <select
          value={selectedLang}
          onChange={(e) => setSelectedLang(e.target.value)}
          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-gray-300 outline-none focus:border-white/20"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
        <button
          onClick={handleTranslate}
          className="rounded-md bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:bg-white/10"
        >
          Translate
        </button>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Custom Font section */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-gray-300">Custom Font</span>
        <button
          onClick={handleUploadFont}
          className="flex items-center justify-center gap-2 rounded-md bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:bg-white/10"
        >
          <Upload className="h-3.5 w-3.5" />
          Upload
        </button>
      </div>
    </div>
  );
}
