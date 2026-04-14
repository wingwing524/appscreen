"use client";

import { useEditorStore } from "@/stores/editor-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { AnyLayer, LayerType, LayerConfigMap } from "@/lib/editor/types";
import { BackgroundPanel } from "./panels/background-panel";
import { TitlePanel } from "./panels/title-panel";
import { SubtitlePanel } from "./panels/subtitle-panel";
import { ScreenshotPanel } from "./panels/screenshot-panel";
import { DevicePanel } from "./panels/device-panel";
import {
  Paintbrush,
  Type,
  TextCursorInput,
  Image,
  Smartphone,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LAYER_ICONS: Record<LayerType, React.ComponentType<{ className?: string }>> = {
  background: Paintbrush,
  title: Type,
  subtitle: TextCursorInput,
  screenshot: Image,
  device: Smartphone,
};

const LAYER_LABELS: Record<LayerType, string> = {
  background: "Background",
  title: "Title",
  subtitle: "Subtitle",
  screenshot: "Image",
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
  title: TitlePanel,
  subtitle: SubtitlePanel,
  screenshot: ScreenshotPanel,
  device: DevicePanel,
};

export function SidebarRight() {
  const slides = useEditorStore((s) => s.slides);
  const activeSlideIndex = useEditorStore((s) => s.activeSlideIndex);
  const updateLayerConfig = useEditorStore((s) => s.updateLayerConfig);
  const toggleLayerVisibility = useEditorStore((s) => s.toggleLayerVisibility);
  const toggleLayerLock = useEditorStore((s) => s.toggleLayerLock);
  const removeLayer = useEditorStore((s) => s.removeLayer);
  const addLayer = useEditorStore((s) => s.addLayer);

  const [expandedLayers, setExpandedLayers] = useState<Set<string>>(new Set());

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

  // Check which layer types are already present
  const existingTypes = new Set(layers.map((l) => l.type));

  // Layer types that can be added (not yet in slide)
  const addableTypes: LayerType[] = (
    ["background", "title", "subtitle", "screenshot", "device"] as LayerType[]
  ).filter((t) => !existingTypes.has(t));

  return (
    <div className="flex w-64 flex-col border-l bg-card">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Layers
        </p>
        {addableTypes.length > 0 && (
          <AddLayerMenu addableTypes={addableTypes} onAdd={addLayer} />
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {layers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <p className="text-sm text-muted-foreground">No layers yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Apply a layout preset or add layers manually
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {layers.map((layer) => {
                const Icon = LAYER_ICONS[layer.type];
                const label = LAYER_LABELS[layer.type];
                const isExpanded = expandedLayers.has(layer.id);
                const PanelComponent = PANEL_COMPONENTS[layer.type];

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
                        <button
                          onClick={() => toggleLayerLock(layer.id)}
                          className="rounded p-0.5 hover:bg-muted"
                          title={layer.locked ? "Unlock" : "Lock"}
                        >
                          {layer.locked ? (
                            <Lock className="h-3 w-3 text-muted-foreground" />
                          ) : (
                            <Unlock className="h-3 w-3 text-muted-foreground" />
                          )}
                        </button>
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
      </ScrollArea>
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
