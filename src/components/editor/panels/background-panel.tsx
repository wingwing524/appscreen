"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { AnyLayer, BackgroundConfig } from "@/lib/editor/types";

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

const PRESET_COLORS = [
  "#ffffff", "#f8f9fa", "#e9ecef", "#dee2e6",
  "#1a1a1a", "#0a0a23", "#1a1a2e", "#16213e",
  "#e94560", "#ff6b6b", "#4facfe", "#43e97b",
  "#fa709a", "#667eea", "#0b8457", "#d35400",
];

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<BackgroundConfig>) => void;
}

export function BackgroundPanel({ layer, onChange }: Props) {
  const config = layer.config as BackgroundConfig;

  return (
    <div className="space-y-4">
      {/* Style selector */}
      <div className="space-y-2">
        <Label className="text-xs">Background Style</Label>
        <div className="flex gap-1">
          {(["solid", "gradient", "image"] as const).map((style) => (
            <button
              key={style}
              onClick={() => onChange({ style })}
              className={`flex-1 rounded-md border px-2 py-1.5 text-xs font-medium capitalize transition-colors ${
                config.style === style
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Solid color */}
      {config.style === "solid" && (
        <div className="space-y-2">
          <Label className="text-xs">Color</Label>
          <div className="grid grid-cols-4 gap-1.5">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => onChange({ solidColor: color })}
                className={`h-8 rounded border transition-transform hover:scale-110 ${
                  config.solidColor === color ? "ring-2 ring-primary" : ""
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.solidColor}
              onChange={(e) => onChange({ solidColor: e.target.value })}
              className="h-8 w-8 cursor-pointer rounded border"
            />
            <Input
              value={config.solidColor}
              onChange={(e) => onChange({ solidColor: e.target.value })}
              className="h-8"
            />
          </div>
        </div>
      )}

      {/* Gradient */}
      {config.style === "gradient" && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {PRESET_GRADIENTS.map((g) => (
              <button
                key={g.name}
                onClick={() =>
                  onChange({ gradientFrom: g.from, gradientTo: g.to })
                }
                className="h-8 rounded border text-[9px] font-medium text-white transition-transform hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
                }}
                title={g.name}
              />
            ))}
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Direction</Label>
            <div className="flex gap-1">
              {(["vertical", "horizontal", "diagonal"] as const).map((dir) => (
                <button
                  key={dir}
                  onClick={() => onChange({ gradientDirection: dir })}
                  className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize ${
                    config.gradientDirection === dir
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  {dir}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs">From</Label>
              <div className="flex items-center gap-1">
                <input
                  type="color"
                  value={config.gradientFrom}
                  onChange={(e) => onChange({ gradientFrom: e.target.value })}
                  className="h-7 w-7 cursor-pointer rounded border"
                />
                <Input
                  value={config.gradientFrom}
                  onChange={(e) => onChange({ gradientFrom: e.target.value })}
                  className="h-7 text-xs"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs">To</Label>
              <div className="flex items-center gap-1">
                <input
                  type="color"
                  value={config.gradientTo}
                  onChange={(e) => onChange({ gradientTo: e.target.value })}
                  className="h-7 w-7 cursor-pointer rounded border"
                />
                <Input
                  value={config.gradientTo}
                  onChange={(e) => onChange({ gradientTo: e.target.value })}
                  className="h-7 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image */}
      {config.style === "image" && (
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = "image/*";
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                  onChange({ imageUrl: ev.target?.result as string });
                };
                reader.readAsDataURL(file);
              };
              input.click();
            }}
          >
            Upload Background Image
          </Button>
          {config.imageUrl && (
            <div className="space-y-2">
              <Label className="text-xs">Position</Label>
              <div className="flex gap-1">
                {(["center", "top", "bottom", "stretch"] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => onChange({ imagePosition: pos })}
                    className={`flex-1 rounded-md border px-1 py-1 text-xs capitalize ${
                      config.imagePosition === pos
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
