"use client";

import { useEditorStore } from "@/stores/editor-store";
import {
  Paintbrush,
  Type,
  Image,
  Smartphone,
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  GripVertical,
} from "lucide-react";
import type { LayerType } from "@/lib/editor/types";
import { cn } from "@/lib/utils";

const LAYER_ICONS: Record<LayerType, React.ComponentType<{ className?: string }>> = {
  background: Paintbrush,
  text: Type,
  image: Image,
  device: Smartphone,
};

export function LayersPanel() {
  const slides = useEditorStore((s) => s.slides);
  const activeSlideIndex = useEditorStore((s) => s.activeSlideIndex);
  const activeLayerId = useEditorStore((s) => s.activeLayerId);
  const setActiveLayer = useEditorStore((s) => s.setActiveLayer);
  const toggleLayerVisibility = useEditorStore((s) => s.toggleLayerVisibility);
  const toggleLayerLock = useEditorStore((s) => s.toggleLayerLock);
  const removeLayer = useEditorStore((s) => s.removeLayer);

  const currentSlide = slides[activeSlideIndex];
  const layers = currentSlide?.layers || [];

  if (layers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <Layers className="mb-2 h-8 w-8 text-gray-600" />
        <p className="text-sm text-gray-400">No layers</p>
        <p className="mt-1 text-xs text-gray-500">
          Apply a layout preset to add layers
        </p>
      </div>
    );
  }

  return (
    <div className="p-2 space-y-1">
      {[...layers].reverse().map((layer) => {
        const Icon = LAYER_ICONS[layer.type];
        const isActive = activeLayerId === layer.id;

        return (
          <div
            key={layer.id}
            className={cn(
              "group flex items-center gap-1.5 rounded-md px-2 py-1.5 cursor-pointer transition-colors",
              isActive
                ? "bg-primary/10 text-gray-200"
                : "hover:bg-white/5 text-gray-400"
            )}
            onClick={() => setActiveLayer(isActive ? null : layer.id)}
          >
            <GripVertical className="h-3 w-3 shrink-0 opacity-0 group-hover:opacity-50 cursor-grab" />
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span className="flex-1 truncate text-xs font-medium">
              {layer.name}
            </span>

            <div
              className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => toggleLayerVisibility(layer.id)}
                className="rounded p-0.5 hover:bg-white/10"
              >
                {layer.visible ? (
                  <Eye className="h-3 w-3" />
                ) : (
                  <EyeOff className="h-3 w-3" />
                )}
              </button>
              <button
                onClick={() => toggleLayerLock(layer.id)}
                className="rounded p-0.5 hover:bg-white/10"
              >
                {layer.locked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <Unlock className="h-3 w-3" />
                )}
              </button>
              <button
                onClick={() => removeLayer(layer.id)}
                className="rounded p-0.5 hover:bg-red-500/20 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
