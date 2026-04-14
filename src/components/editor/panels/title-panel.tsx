"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GOOGLE_FONTS } from "@/lib/constants/fonts";
import type { AnyLayer, TitleConfig } from "@/lib/editor/types";
import { Bold, Italic, Underline } from "lucide-react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<TitleConfig>) => void;
}

export function TitlePanel({ layer, onChange }: Props) {
  const config = layer.config as TitleConfig;

  return (
    <div className="space-y-4">
      {/* Text content */}
      <div className="space-y-2">
        <Label className="text-xs">Text</Label>
        <Textarea
          value={config.text}
          onChange={(e) => onChange({ text: e.target.value })}
          className="min-h-[60px] resize-none text-sm"
          rows={2}
        />
      </div>

      {/* B / I / U toggles */}
      <div className="flex gap-1">
        <button
          onClick={() =>
            onChange({
              fontWeight: config.fontWeight === "bold" ? "normal" : "bold",
            })
          }
          className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
            config.fontWeight === "bold"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          onClick={() =>
            onChange({
              fontStyle: config.fontStyle === "italic" ? "normal" : "italic",
            })
          }
          className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
            config.fontStyle === "italic"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          onClick={() => onChange({ underline: !config.underline })}
          className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
            config.underline
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
        >
          <Underline className="h-4 w-4" />
        </button>

        {/* Text color */}
        <div className="ml-auto flex items-center gap-1">
          <input
            type="color"
            value={config.color}
            onChange={(e) => onChange({ color: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border"
          />
        </div>
      </div>

      {/* Font family */}
      <div className="space-y-2">
        <Label className="text-xs">Font Family</Label>
        <select
          value={config.fontFamily}
          onChange={(e) => onChange({ fontFamily: e.target.value })}
          className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
        >
          <optgroup label="Sans Serif">
            {GOOGLE_FONTS.filter((f) => f.category === "sans-serif").map((f) => (
              <option key={f.value} value={f.value}>
                {f.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Serif">
            {GOOGLE_FONTS.filter((f) => f.category === "serif").map((f) => (
              <option key={f.value} value={f.value}>
                {f.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Monospace">
            {GOOGLE_FONTS.filter((f) => f.category === "monospace").map((f) => (
              <option key={f.value} value={f.value}>
                {f.name}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {/* Font size */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Size</Label>
          <Input
            type="number"
            value={config.fontSize}
            onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
            className="h-8"
            min={12}
            max={120}
          />
        </div>
        <div>
          <Label className="text-xs">Weight</Label>
          <select
            value={config.fontWeight}
            onChange={(e) => onChange({ fontWeight: e.target.value })}
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
          >
            <option value="300">Light</option>
            <option value="normal">Normal</option>
            <option value="500">Medium</option>
            <option value="600">Semibold</option>
            <option value="bold">Bold</option>
            <option value="800">Extra Bold</option>
            <option value="900">Black</option>
          </select>
        </div>
      </div>

      {/* Alignment */}
      <div className="space-y-2">
        <Label className="text-xs">Alignment</Label>
        <div className="flex gap-1">
          {(["left", "center", "right"] as const).map((align) => (
            <button
              key={align}
              onClick={() => onChange({ textAlign: align })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.textAlign === align
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {align}
            </button>
          ))}
        </div>
      </div>

      {/* Position */}
      <div className="space-y-2">
        <Label className="text-xs">Vertical Position</Label>
        <div className="flex gap-1">
          {(["top", "middle", "bottom"] as const).map((pos) => (
            <button
              key={pos}
              onClick={() => onChange({ position: pos })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.position === pos
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
