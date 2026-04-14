"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GOOGLE_FONTS } from "@/lib/constants/fonts";
import type { AnyLayer, SubtitleConfig } from "@/lib/editor/types";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<SubtitleConfig>) => void;
}

export function SubtitlePanel({ layer, onChange }: Props) {
  const config = layer.config as SubtitleConfig;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-xs">Subtitle Text</Label>
        <Textarea
          value={config.text}
          onChange={(e) => onChange({ text: e.target.value })}
          className="min-h-[60px] resize-none text-sm"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs">Font</Label>
        <select
          value={config.fontFamily}
          onChange={(e) => onChange({ fontFamily: e.target.value })}
          className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
        >
          {GOOGLE_FONTS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label className="text-xs">Size</Label>
          <Input
            type="number"
            value={config.fontSize}
            onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
            className="h-8"
            min={10}
            max={60}
          />
        </div>
        <div>
          <Label className="text-xs">Color</Label>
          <div className="flex items-center gap-1">
            <input
              type="color"
              value={config.color.replace("cc", "")}
              onChange={(e) => onChange({ color: e.target.value })}
              className="h-8 w-8 cursor-pointer rounded border"
            />
            <Input
              value={config.color}
              onChange={(e) => onChange({ color: e.target.value })}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>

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
    </div>
  );
}
