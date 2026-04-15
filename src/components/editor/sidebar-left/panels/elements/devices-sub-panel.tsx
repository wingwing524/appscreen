"use client";

import { useState } from "react";
import {
  DEVICE_THUMBNAILS,
  type DeviceThumbnail,
} from "@/lib/constants/device-thumbnails";
import { useEditorStore } from "@/stores/editor-store";
import { LAYER_MULTIPLICITY } from "@/lib/editor/types";

type StyleFilter = "all" | "flat" | "3d" | "handheld";

const STYLE_FILTERS: { id: StyleFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flat", label: "Flat" },
  { id: "3d", label: "3D" },
  { id: "handheld", label: "Handheld" },
];

export function DevicesSubPanel() {
  const [styleFilter, setStyleFilter] = useState<StyleFilter>("all");
  const { addLayer, updateLayerConfig, getActiveSlide } = useEditorStore();

  const filtered =
    styleFilter === "all"
      ? DEVICE_THUMBNAILS
      : DEVICE_THUMBNAILS.filter((d) => d.style === styleFilter);

  function handleClick(thumb: DeviceThumbnail) {
    const slide = getActiveSlide();
    if (!slide) return;

    // Device is single-multiplicity — check if one already exists
    if (LAYER_MULTIPLICITY.device === "single") {
      const existing = slide.layers.find((l) => l.type === "device");
      if (existing) {
        updateLayerConfig(existing.id, { deviceSlug: thumb.slug });
        return;
      }
    }

    addLayer("device", { deviceSlug: thumb.slug });
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Style filter buttons */}
      <div className="flex flex-wrap gap-1">
        {STYLE_FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setStyleFilter(f.id)}
            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
              styleFilter === f.id
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-gray-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Device thumbnail grid */}
      <div className="grid grid-cols-2 gap-2">
        {filtered.map((thumb) => (
          <button
            key={`${thumb.slug}-${thumb.label}`}
            onClick={() => handleClick(thumb)}
            className="group flex flex-col items-center gap-1.5 rounded-lg border border-white/10 p-2 transition-colors hover:bg-white/10"
          >
            <div
              className="h-20 w-full rounded-md"
              style={{ backgroundColor: thumb.color }}
            />
            <span className="text-[11px] leading-tight text-gray-400 group-hover:text-gray-300">
              {thumb.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
