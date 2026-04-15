"use client";

import { useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { registry } from "@/lib/editor/registry";
import "@/lib/editor/presets";
import type { LayoutPreset } from "@/lib/editor/types";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "simple", label: "Simple" },
  { id: "marketing", label: "Marketing" },
  { id: "minimal", label: "Minimal" },
  { id: "fitness", label: "Fitness" },
  { id: "finance", label: "Finance" },
  { id: "social", label: "Social" },
  { id: "food", label: "Food" },
  { id: "productivity", label: "Productivity" },
  { id: "games", label: "Games" },
  { id: "education", label: "Education" },
] as const;

/**
 * Generate a small SVG preview showing the preset's gradient colors.
 * This gives users a visual sense of what the preset looks like.
 */
function PresetPreview({ preset }: { preset: LayoutPreset }) {
  const bgLayer = preset.layers.find((l) => l.type === "background");
  const textLayer = preset.layers.find((l) => l.type === "text");
  const hasDevice = preset.layers.some((l) => l.type === "device");

  const bgConfig = bgLayer?.config as Record<string, unknown> | undefined;
  const textConfig = textLayer?.config as Record<string, unknown> | undefined;

  // Determine background fill
  let bgFill = "#667eea";
  let bgFill2 = "#764ba2";
  if (bgConfig?.style === "solid") {
    bgFill = (bgConfig.solidColor as string) || "#667eea";
    bgFill2 = bgFill;
  } else if (bgConfig?.style === "gradient") {
    bgFill = (bgConfig.gradientFrom as string) || "#667eea";
    bgFill2 = (bgConfig.gradientTo as string) || "#764ba2";
  }

  const textColor = (textConfig?.color as string) || "#ffffff";
  const title = ((textConfig?.text as string) || "").split("\n")[0].slice(0, 16);

  return (
    <svg viewBox="0 0 90 160" className="h-full w-full rounded">
      <defs>
        <linearGradient id={`g-${preset.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bgFill} />
          <stop offset="100%" stopColor={bgFill2} />
        </linearGradient>
      </defs>
      <rect width="90" height="160" rx="4" fill={`url(#g-${preset.id})`} />
      {/* Title text preview */}
      {title && (
        <text
          x="45"
          y="30"
          fill={textColor}
          fontSize="8"
          fontWeight="bold"
          fontFamily="sans-serif"
          textAnchor="middle"
          opacity="0.9"
        >
          {title}
        </text>
      )}
      {/* Device mock */}
      {hasDevice && (
        <g>
          <rect x="25" y="55" width="40" height="72" rx="4" fill="rgba(0,0,0,0.3)" />
          <rect x="27" y="60" width="36" height="62" rx="2" fill="rgba(255,255,255,0.15)" />
        </g>
      )}
    </svg>
  );
}

export function TemplatesPanel() {
  const applyPreset = useEditorStore((s) => s.applyPreset);
  const activePresetId = useEditorStore((s) => s.activePresetId);
  const presets = registry.getAllPresets();
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? presets
      : presets.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-3">
      {/* Category filter pills */}
      <div className="flex flex-wrap gap-1 px-3 pt-3">
        {CATEGORIES.map((cat) => {
          const count =
            cat.id === "all"
              ? presets.length
              : presets.filter((p) => p.category === cat.id).length;
          if (count === 0 && cat.id !== "all") return null;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Template grid */}
      <div className="grid grid-cols-2 gap-2 px-3 pb-3">
        {filtered.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyPreset(preset.id)}
            className={`group flex flex-col items-center gap-1.5 rounded-lg border p-2 text-center transition-all hover:border-primary/50 hover:scale-[1.02] ${
              activePresetId === preset.id
                ? "border-primary bg-primary/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="h-24 w-full overflow-hidden rounded">
              <PresetPreview preset={preset} />
            </div>
            <span className="text-[10px] font-medium leading-tight text-gray-300">
              {preset.name}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="px-3 text-xs text-gray-500">
          No templates in this category yet.
        </p>
      )}
    </div>
  );
}
