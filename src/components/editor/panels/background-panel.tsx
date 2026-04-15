"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { AnyLayer, BackgroundConfig } from "@/lib/editor/types";
import { Upload, ImageIcon } from "lucide-react";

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

  const handleImageUpload = () => {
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
  };

  return (
    <div className="space-y-4">
      {/* Panoramic style toggle */}
      <div className="space-y-2">
        <Label className="text-xs">Panoramic style</Label>
        <button
          onClick={() => onChange({ panoramic: !config.panoramic })}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            config.panoramic
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
        >
          Panoramic background
        </button>
      </div>

      {/* Background style selector */}
      <div className="space-y-2">
        <Label className="text-xs">Background style</Label>
        <div className="flex gap-1">
          {(["solid", "gradient", "image"] as const).map((style) => (
            <button
              key={style}
              onClick={() => onChange({ style })}
              className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                config.style === style
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
              title={style}
            >
              {style === "solid" && (
                <div className="h-4 w-4 rounded-full border" style={{ backgroundColor: config.solidColor }} />
              )}
              {style === "gradient" && (
                <div
                  className="h-4 w-4 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${config.gradientFrom}, ${config.gradientTo})` }}
                />
              )}
              {style === "image" && <ImageIcon className="h-4 w-4" />}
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

      {/* Image background */}
      {config.style === "image" && (
        <div className="space-y-3">
          <Label className="text-xs">Background image</Label>

          {/* Image preview + controls side by side */}
          <div className="flex gap-3">
            {config.imageUrl ? (
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-muted/30">
                <img
                  src={config.imageUrl}
                  alt="Background"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md border bg-muted/30">
                <ImageIcon className="h-8 w-8 text-muted-foreground/30" />
              </div>
            )}
            <div className="flex flex-1 flex-col gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Vertical position</Label>
                <select
                  value={config.imagePosition}
                  onChange={(e) =>
                    onChange({
                      imagePosition: e.target.value as BackgroundConfig["imagePosition"],
                    })
                  }
                  className="flex h-7 w-full rounded-md border border-input bg-background px-2 text-xs"
                >
                  <option value="center">Center</option>
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                  <option value="stretch">Stretch</option>
                </select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Image rotation</Label>
                <select
                  className="flex h-7 w-full rounded-md border border-input bg-background px-2 text-xs"
                  defaultValue="none"
                >
                  <option value="none">None</option>
                  <option value="90">90°</option>
                  <option value="180">180°</option>
                  <option value="270">270°</option>
                </select>
              </div>
            </div>
          </div>

          <Button
            variant="default"
            size="sm"
            className="w-full"
            onClick={handleImageUpload}
          >
            <Upload className="mr-2 h-3.5 w-3.5" />
            New background
          </Button>
        </div>
      )}
    </div>
  );
}
