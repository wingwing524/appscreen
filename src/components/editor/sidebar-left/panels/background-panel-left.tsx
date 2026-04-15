"use client";

import { useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { Upload, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BackgroundConfig } from "@/lib/editor/types";

const PRESET_COLORS = [
  "#ffffff", "#f8f9fa", "#e9ecef", "#dee2e6",
  "#1a1a1a", "#0a0a23", "#1a1a2e", "#16213e",
  "#e94560", "#ff6b6b", "#4facfe", "#43e97b",
  "#fa709a", "#667eea", "#0b8457", "#d35400",
];

const PRESET_GRADIENTS = [
  { from: "#667eea", to: "#764ba2", name: "Purple" },
  { from: "#f093fb", to: "#f5576c", name: "Pink" },
  { from: "#4facfe", to: "#00f2fe", name: "Ocean" },
  { from: "#43e97b", to: "#38f9d7", name: "Green" },
  { from: "#fa709a", to: "#fee140", name: "Warm" },
  { from: "#a18cd1", to: "#fbc2eb", name: "Lavender" },
  { from: "#0c3483", to: "#a2b6df", name: "Deep Sea" },
  { from: "#0f0c29", to: "#302b63", name: "Midnight" },
];

type SubTab = "solid" | "gradient" | "image";

function applyBackground(changes: Partial<BackgroundConfig>) {
  const store = useEditorStore.getState();
  const slide = store.getActiveSlide();
  const bgLayer = slide?.layers.find((l) => l.type === "background");
  if (bgLayer) {
    store.updateLayerConfig(bgLayer.id, changes);
  } else {
    store.addLayer("background", changes);
  }
}

export function BackgroundPanelLeft() {
  const [subTab, setSubTab] = useState<SubTab>("solid");
  const [hexInput, setHexInput] = useState("#1a1a2e");

  const handleSolidColor = (color: string) => {
    setHexInput(color);
    applyBackground({ style: "solid", solidColor: color });
  };

  const handleHexSubmit = () => {
    const trimmed = hexInput.trim();
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)) {
      applyBackground({ style: "solid", solidColor: trimmed });
    }
  };

  const handleGradient = (from: string, to: string) => {
    applyBackground({ style: "gradient", gradientFrom: from, gradientTo: to });
  };

  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        applyBackground({ style: "image", imageUrl: ev.target?.result as string });
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  return (
    <div className="p-3 space-y-3">
      {/* Sub-tabs */}
      <div className="flex rounded-md border border-white/10 overflow-hidden">
        {(["solid", "gradient", "image"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSubTab(tab)}
            className={cn(
              "flex-1 px-2 py-1.5 text-xs font-medium capitalize transition-colors",
              subTab === tab
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-gray-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Solid tab */}
      {subTab === "solid" && (
        <div className="space-y-3">
          {/* Hex input */}
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={hexInput}
              onChange={(e) => {
                setHexInput(e.target.value);
                applyBackground({ style: "solid", solidColor: e.target.value });
              }}
              className="h-8 w-8 cursor-pointer rounded border border-white/10 bg-transparent"
            />
            <input
              type="text"
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value)}
              onBlur={handleHexSubmit}
              onKeyDown={(e) => e.key === "Enter" && handleHexSubmit()}
              className="h-8 flex-1 rounded-md border border-white/10 bg-white/5 px-2 text-xs text-gray-300 outline-none focus:border-primary/50"
              placeholder="#000000"
            />
          </div>

          {/* Color swatches */}
          <div className="grid grid-cols-4 gap-1.5">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => handleSolidColor(color)}
                className={cn(
                  "h-8 rounded border border-white/10 transition-transform hover:scale-110",
                  hexInput === color && "ring-2 ring-primary"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Gradient tab */}
      {subTab === "gradient" && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {PRESET_GRADIENTS.map((g) => (
              <button
                key={g.name}
                onClick={() => handleGradient(g.from, g.to)}
                className="h-8 rounded border border-white/10 transition-transform hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
                }}
                title={g.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Image tab */}
      {subTab === "image" && (
        <div className="space-y-3">
          <button
            onClick={handleImageUpload}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-white/10 bg-white/5 px-3 py-6 text-xs text-gray-400 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-gray-300"
          >
            <Upload className="h-4 w-4" />
            Upload background image
          </button>
        </div>
      )}
    </div>
  );
}
