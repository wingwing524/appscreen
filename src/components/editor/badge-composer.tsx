"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  renderBadgesSVG,
  badgeSVGToDataUrl,
} from "@/lib/editor/badge-renderer-svg";
import { CANVAS_WIDTH } from "@/lib/editor/types";

interface BadgeComposerProps {
  onApply: (dataUrl: string) => void;
  onCancel: () => void;
}

const PILL_COLOR_PRESETS = [
  { label: "White", value: "#ffffff" },
  { label: "Light Blue", value: "rgba(255,255,255,0.3)" },
  { label: "Blue", value: "#E3F2FD" },
  { label: "Green", value: "#E8F5E9" },
  { label: "Purple", value: "#F3E5F5" },
  { label: "Transparent", value: "transparent" },
];

const TEXT_COLOR_PRESETS = [
  { label: "Dark", value: "#333333" },
  { label: "White", value: "#ffffff" },
  { label: "Black", value: "#000000" },
  { label: "Blue", value: "#1565C0" },
];

export function BadgeComposer({ onApply, onCancel }: BadgeComposerProps) {
  const [features, setFeatures] = useState(
    "Healthy Mood\nSmart brain\nPersonal Growth"
  );
  const [style, setStyle] = useState<"pill" | "rounded" | "tag">("pill");
  const [layout, setLayout] = useState<"vertical" | "scattered">("scattered");
  const [pillColor, setPillColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#333333");
  const [showIcon, setShowIcon] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const featureList = features
    .split("\n")
    .map((f) => f.trim())
    .filter(Boolean);

  const generatePreview = useCallback(async () => {
    if (featureList.length === 0) {
      setPreviewUrl(null);
      return;
    }

    const svg = renderBadgesSVG({
      features: featureList,
      style,
      layout,
      pillColor,
      textColor,
      showIcon,
      fontSize,
      canvasWidth: CANVAS_WIDTH,
      canvasHeight: 400,
    });

    try {
      const dataUrl = await badgeSVGToDataUrl(svg);
      setPreviewUrl(dataUrl);
    } catch {
      setPreviewUrl(null);
    }
  }, [featureList.join(","), style, layout, pillColor, textColor, showIcon, fontSize]);

  useEffect(() => {
    const timer = setTimeout(generatePreview, 300);
    return () => clearTimeout(timer);
  }, [generatePreview]);

  const handleApply = async () => {
    if (featureList.length === 0) return;
    setGenerating(true);

    try {
      const svg = renderBadgesSVG({
        features: featureList,
        style,
        layout,
        pillColor,
        textColor,
        showIcon,
        fontSize,
        canvasWidth: CANVAS_WIDTH,
        canvasHeight: 400,
      });
      const dataUrl = await badgeSVGToDataUrl(svg, 3); // Higher resolution for final output
      onApply(dataUrl);
    } catch {
      // Failed to generate
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-4 rounded-md border p-3">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        Badge Composer
      </p>

      {/* Feature names */}
      <div className="space-y-2">
        <Label className="text-xs">Features (one per line)</Label>
        <Textarea
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          className="min-h-[80px] resize-none text-sm"
          rows={4}
          placeholder={"Healthy Mood\nSmart brain\nPersonal Growth"}
        />
      </div>

      {/* Style */}
      <div className="space-y-2">
        <Label className="text-xs">Style</Label>
        <div className="flex gap-1">
          {(["pill", "rounded", "tag"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStyle(s)}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                style === s
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Layout */}
      <div className="space-y-2">
        <Label className="text-xs">Layout</Label>
        <div className="flex gap-1">
          {(["scattered", "vertical"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                layout === l
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Pill Color */}
      <div className="space-y-2">
        <Label className="text-xs">Pill Color</Label>
        <div className="flex flex-wrap gap-1.5">
          {PILL_COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setPillColor(preset.value)}
              className={`h-7 w-7 rounded-md border transition-all ${
                pillColor === preset.value
                  ? "ring-2 ring-primary ring-offset-1"
                  : ""
              }`}
              style={{
                backgroundColor:
                  preset.value === "transparent" ? "#fff" : preset.value,
                backgroundImage:
                  preset.value === "transparent"
                    ? "repeating-conic-gradient(#ddd 0% 25%, transparent 0% 50%)"
                    : undefined,
                backgroundSize:
                  preset.value === "transparent" ? "8px 8px" : undefined,
              }}
              title={preset.label}
            />
          ))}
          <input
            type="color"
            value={pillColor === "transparent" ? "#ffffff" : pillColor}
            onChange={(e) => setPillColor(e.target.value)}
            className="h-7 w-7 cursor-pointer rounded-md border"
          />
        </div>
      </div>

      {/* Text Color */}
      <div className="space-y-2">
        <Label className="text-xs">Text Color</Label>
        <div className="flex flex-wrap gap-1.5">
          {TEXT_COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setTextColor(preset.value)}
              className={`h-7 w-7 rounded-md border transition-all ${
                textColor === preset.value
                  ? "ring-2 ring-primary ring-offset-1"
                  : ""
              }`}
              style={{ backgroundColor: preset.value }}
              title={preset.label}
            />
          ))}
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            className="h-7 w-7 cursor-pointer rounded-md border"
          />
        </div>
      </div>

      {/* Font Size */}
      <div className="space-y-2">
        <Label className="text-xs">Font Size</Label>
        <Input
          type="number"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="h-8"
          min={10}
          max={24}
        />
      </div>

      {/* Show Icon toggle */}
      <div className="flex items-center justify-between">
        <Label className="text-xs">Show Icons</Label>
        <button
          onClick={() => setShowIcon(!showIcon)}
          className={`relative h-5 w-9 rounded-full transition-colors ${
            showIcon ? "bg-primary" : "bg-muted"
          }`}
        >
          <span
            className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              showIcon ? "translate-x-4" : ""
            }`}
          />
        </button>
      </div>

      {/* Preview */}
      {previewUrl && (
        <div className="space-y-2">
          <Label className="text-xs">Preview</Label>
          <div className="overflow-hidden rounded-md border bg-muted/30 p-2">
            <img
              src={previewUrl}
              alt="Badge preview"
              className="w-full object-contain"
              style={{ maxHeight: "160px" }}
            />
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          size="sm"
          className="flex-1"
          onClick={handleApply}
          disabled={featureList.length === 0 || generating}
        >
          {generating ? "Generating..." : "Apply Badges"}
        </Button>
      </div>
    </div>
  );
}
