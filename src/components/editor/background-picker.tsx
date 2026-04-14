"use client";

import { useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Rect, Gradient, FabricImage } from "fabric";
import { Paintbrush, ImagePlus } from "lucide-react";

const PRESET_COLORS = [
  "#ffffff", "#f8f9fa", "#1a1a1a", "#0a0a23",
  "#1a1a2e", "#16213e", "#0f3460", "#2c3e50",
  "#e94560", "#ff6b6b", "#d35400", "#e74c3c",
  "#0b8457", "#1d8348", "#4a0e8f", "#6c3483",
  "#2d3436", "#636e72", "#b71c1c", "#880e4f",
];

const PRESET_GRADIENTS = [
  { from: "#667eea", to: "#764ba2", name: "Purple Haze" },
  { from: "#f093fb", to: "#f5576c", name: "Pink Sunset" },
  { from: "#4facfe", to: "#00f2fe", name: "Ocean Blue" },
  { from: "#43e97b", to: "#38f9d7", name: "Fresh Green" },
  { from: "#fa709a", to: "#fee140", name: "Warm Glow" },
  { from: "#a18cd1", to: "#fbc2eb", name: "Lavender" },
  { from: "#ffecd2", to: "#fcb69f", name: "Peach" },
  { from: "#0c3483", to: "#a2b6df", name: "Deep Sea" },
  { from: "#1a1a2e", to: "#16213e", name: "Dark Navy" },
  { from: "#0f0c29", to: "#302b63", name: "Midnight" },
];

export function BackgroundPicker() {
  const canvas = useEditorStore((s) => s.canvas);
  const [activeTab, setActiveTab] = useState<"solid" | "gradient" | "image">("solid");
  const [customColor, setCustomColor] = useState("#1a1a2e");

  const applySolidBackground = (color: string) => {
    if (!canvas) return;

    // Remove existing background rect if any
    removeBackgroundObject();

    const bg = new Rect({
      left: 0,
      top: 0,
      width: canvas.getWidth(),
      height: canvas.getHeight(),
      fill: color,
      selectable: false,
      evented: false,
    });
    (bg as unknown as Record<string, string>).id = "__bg_rect__";

    canvas.add(bg);
    canvas.sendObjectToBack(bg);

    // Move device frame objects below background if present
    reorderLayers();
    canvas.requestRenderAll();
  };

  const applyGradientBackground = (from: string, to: string) => {
    if (!canvas) return;

    removeBackgroundObject();

    const bg = new Rect({
      left: 0,
      top: 0,
      width: canvas.getWidth(),
      height: canvas.getHeight(),
      selectable: false,
      evented: false,
    });

    bg.set(
      "fill",
      new Gradient({
        type: "linear",
        coords: { x1: 0, y1: 0, x2: 0, y2: canvas.getHeight() },
        colorStops: [
          { offset: 0, color: from },
          { offset: 1, color: to },
        ],
      })
    );

    (bg as unknown as Record<string, string>).id = "__bg_rect__";

    canvas.add(bg);
    canvas.sendObjectToBack(bg);
    reorderLayers();
    canvas.requestRenderAll();
  };

  const applyImageBackground = () => {
    if (!canvas) return;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async (ev) => {
        const dataUrl = ev.target?.result as string;

        removeBackgroundObject();

        const img = await FabricImage.fromURL(dataUrl);
        const canvasW = canvas.getWidth();
        const canvasH = canvas.getHeight();
        const scale = Math.max(
          canvasW / (img.width || 1),
          canvasH / (img.height || 1)
        );
        img.set({
          left: 0,
          top: 0,
          scaleX: scale,
          scaleY: scale,
          selectable: false,
          evented: false,
        });
        (img as unknown as Record<string, string>).id = "__bg_rect__";

        canvas.add(img);
        canvas.sendObjectToBack(img);
        reorderLayers();
        canvas.requestRenderAll();
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const removeBackgroundObject = () => {
    if (!canvas) return;
    const existing = canvas.getObjects().filter(
      (obj) => (obj as unknown as Record<string, string>).id === "__bg_rect__"
    );
    existing.forEach((obj) => canvas.remove(obj));
  };

  const reorderLayers = () => {
    if (!canvas) return;
    // Ensure device frame parts are behind bg but screen white is on top of bg
    const objects = canvas.getObjects();
    const deviceFrameParts = objects.filter((obj) => {
      const id = (obj as unknown as Record<string, string>).id || "";
      return id.startsWith("__device_frame_");
    });
    deviceFrameParts.forEach((obj) => canvas.sendObjectToBack(obj));
    // Then send bg to very back of device frame stack
    const bg = objects.find(
      (obj) => (obj as unknown as Record<string, string>).id === "__bg_rect__"
    );
    if (bg) {
      // bg should be above the outer bezel but below the screen white rect
      // For now, just put it right after device frame parts
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-muted-foreground">Background</p>

      <div className="flex gap-1">
        {(["solid", "gradient", "image"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-md px-2 py-1 text-xs font-medium capitalize transition-colors ${
              activeTab === tab
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "solid" && (
        <div className="space-y-3">
          <div className="grid grid-cols-5 gap-1.5">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => applySolidBackground(color)}
                className="h-8 w-full rounded border border-border transition-transform hover:scale-110"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded border"
            />
            <Input
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              className="h-8 flex-1"
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() => applySolidBackground(customColor)}
            >
              Apply
            </Button>
          </div>
        </div>
      )}

      {activeTab === "gradient" && (
        <div className="grid grid-cols-2 gap-1.5">
          {PRESET_GRADIENTS.map((g) => (
            <button
              key={g.name}
              onClick={() => applyGradientBackground(g.from, g.to)}
              className="flex h-10 items-center justify-center rounded border border-border text-[10px] font-medium text-white transition-transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
              }}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}

      {activeTab === "image" && (
        <Button
          variant="outline"
          className="w-full"
          onClick={applyImageBackground}
        >
          <ImagePlus className="mr-2 h-4 w-4" />
          Upload Background Image
        </Button>
      )}
    </div>
  );
}
