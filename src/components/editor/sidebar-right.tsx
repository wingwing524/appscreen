"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import type { AnyLayer, LayerType, LayerConfigMap } from "@/lib/editor/types";
import { LAYER_MULTIPLICITY } from "@/lib/editor/types";
import { BackgroundPanel } from "./panels/background-panel";
import { TextPanel } from "./panels/text-panel";
import { ImagePanel } from "./panels/image-panel";
import { DevicePanel } from "./panels/device-panel";
import { registry } from "@/lib/editor/registry";
import {
  Paintbrush,
  Type,
  Image,
  Smartphone,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Plus,
  Copy,
  Layers,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LAYER_ICONS: Record<LayerType, React.ComponentType<{ className?: string }>> = {
  background: Paintbrush,
  text: Type,
  image: Image,
  device: Smartphone,
};

const LAYER_LABELS: Record<LayerType, string> = {
  background: "Background",
  text: "Title & Subtitle",
  image: "Image",
  device: "Device",
};

// Panel component map — auto-routes based on layer type
const PANEL_COMPONENTS: Record<
  LayerType,
  React.ComponentType<{
    layer: AnyLayer;
    onChange: (changes: Partial<LayerConfigMap[LayerType]>) => void;
  }>
> = {
  background: BackgroundPanel,
  text: TextPanel,
  image: ImagePanel,
  device: DevicePanel,
};

const ALL_LAYER_TYPES: LayerType[] = ["background", "text", "image", "device"];

export function SidebarRight() {
  const slides = useEditorStore((s) => s.slides);
  const activeSlideIndex = useEditorStore((s) => s.activeSlideIndex);
  const activePresetId = useEditorStore((s) => s.activePresetId);
  const updateLayerConfig = useEditorStore((s) => s.updateLayerConfig);
  const toggleLayerVisibility = useEditorStore((s) => s.toggleLayerVisibility);
  const toggleLayerLock = useEditorStore((s) => s.toggleLayerLock);
  const removeLayer = useEditorStore((s) => s.removeLayer);
  const addLayer = useEditorStore((s) => s.addLayer);
  const duplicateLayer = useEditorStore((s) => s.duplicateLayer);
  const moveLayerUp = useEditorStore((s) => s.moveLayerUp);
  const moveLayerDown = useEditorStore((s) => s.moveLayerDown);
  const applyPreset = useEditorStore((s) => s.applyPreset);

  const [expandedLayers, setExpandedLayers] = useState<Set<string>>(new Set());
  const [showPresetPicker, setShowPresetPicker] = useState(false);

  const currentSlide = slides[activeSlideIndex];
  const layers = currentSlide?.layers || [];

  const toggleExpanded = (layerId: string) => {
    setExpandedLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layerId)) {
        next.delete(layerId);
      } else {
        next.add(layerId);
      }
      return next;
    });
  };

  // Determine which layer types can be added
  const existingTypes = new Set(layers.map((l) => l.type));
  const addableTypes = ALL_LAYER_TYPES.filter((t) => {
    if (LAYER_MULTIPLICITY[t] === "multiple") return true;
    return !existingTypes.has(t);
  });

  // Get active preset name
  const activePreset = activePresetId ? registry.getPreset(activePresetId) : null;

  return (
    <div className="flex w-64 shrink-0 flex-col border-l bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Layers
        </p>
        {addableTypes.length > 0 && (
          <AddLayerMenu addableTypes={addableTypes} onAdd={addLayer} />
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {/* Layout toggle */}
          <div className="mb-2">
            <div
              className="flex items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2 cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => setShowPresetPicker(!showPresetPicker)}
            >
              <Layers className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium flex-1">Layout</span>
              <span className="text-xs text-muted-foreground">
                {activePreset?.name || "None"}
              </span>
              {showPresetPicker ? (
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
              )}
            </div>
            {showPresetPicker && (
              <div className="mt-1 rounded-md border bg-popover p-1">
                {registry.getAllPresets().map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      applyPreset(preset.id);
                      setShowPresetPicker(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs hover:bg-muted",
                      activePresetId === preset.id && "bg-muted font-medium"
                    )}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {layers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <p className="text-sm text-muted-foreground">No layers yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Apply a layout preset or add layers manually
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {layers.map((layer, index) => {
                const Icon = LAYER_ICONS[layer.type];
                const label = LAYER_LABELS[layer.type];
                const isExpanded = expandedLayers.has(layer.id);
                const PanelComponent = PANEL_COMPONENTS[layer.type];
                const isFirst = index === 0;
                const isLast = index === layers.length - 1;

                return (
                  <div key={layer.id} className="rounded-lg border">
                    {/* Layer header */}
                    <div
                      className={cn(
                        "flex items-center gap-1 px-2 py-1.5 cursor-pointer transition-colors hover:bg-muted/50",
                        isExpanded && "bg-muted/30"
                      )}
                      onClick={() => toggleExpanded(layer.id)}
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3 w-3 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronRight className="h-3 w-3 text-muted-foreground shrink-0" />
                      )}
                      <Icon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="text-xs font-medium flex-1 truncate">
                        {layer.name || label}
                      </span>

                      {/* Layer controls */}
                      <div
                        className="flex items-center gap-0.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Reorder buttons */}
                        <button
                          onClick={() => moveLayerUp(layer.id)}
                          disabled={isFirst}
                          className="rounded p-0.5 hover:bg-muted disabled:opacity-30"
                          title="Move up"
                        >
                          <ChevronUp className="h-3 w-3 text-muted-foreground" />
                        </button>
                        <button
                          onClick={() => moveLayerDown(layer.id)}
                          disabled={isLast}
                          className="rounded p-0.5 hover:bg-muted disabled:opacity-30"
                          title="Move down"
                        >
                          <ChevronDown className="h-3 w-3 text-muted-foreground" />
                        </button>

                        {/* Duplicate */}
                        <button
                          onClick={() => duplicateLayer(layer.id)}
                          className="rounded p-0.5 hover:bg-muted"
                          title="Duplicate layer"
                        >
                          <Copy className="h-3 w-3 text-muted-foreground" />
                        </button>

                        {/* Visibility */}
                        <button
                          onClick={() => toggleLayerVisibility(layer.id)}
                          className="rounded p-0.5 hover:bg-muted"
                          title={layer.visible ? "Hide" : "Show"}
                        >
                          {layer.visible ? (
                            <Eye className="h-3 w-3 text-muted-foreground" />
                          ) : (
                            <EyeOff className="h-3 w-3 text-muted-foreground" />
                          )}
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => removeLayer(layer.id)}
                          className="rounded p-0.5 hover:bg-destructive/10 hover:text-destructive"
                          title="Remove layer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Layer config panel (expanded) */}
                    {isExpanded && PanelComponent && (
                      <div className="border-t px-3 py-3">
                        <PanelComponent
                          layer={layer}
                          onChange={(changes) =>
                            updateLayerConfig(layer.id, changes)
                          }
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AddLayerMenu({
  addableTypes,
  onAdd,
}: {
  addableTypes: LayerType[];
  onAdd: (type: LayerType) => string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon-xs"
        onClick={() => setOpen(!open)}
      >
        <Plus className="h-3.5 w-3.5" />
      </Button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-md border bg-popover p-1 shadow-md">
            {addableTypes.map((type) => {
              const Icon = LAYER_ICONS[type];
              const label = LAYER_LABELS[type];
              return (
                <button
                  key={type}
                  onClick={() => {
                    onAdd(type);
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-xs hover:bg-muted"
                >
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  {label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
