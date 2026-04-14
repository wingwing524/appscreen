"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { registry } from "@/lib/editor/registry";
import "@/lib/editor/presets";
import {
  LayoutGrid,
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Paintbrush,
  Type,
  TextCursorInput,
  Image,
  Smartphone,
  GripVertical,
} from "lucide-react";
import type { LayerType } from "@/lib/editor/types";
import { cn } from "@/lib/utils";

const LAYER_ICONS: Record<LayerType, React.ComponentType<{ className?: string }>> = {
  background: Paintbrush,
  title: Type,
  subtitle: TextCursorInput,
  screenshot: Image,
  device: Smartphone,
};

export function SidebarLeft() {
  return (
    <div className="flex w-64 flex-col border-r bg-card">
      <Tabs defaultValue="presets" className="flex flex-1 flex-col">
        <TabsList className="mx-3 mt-3">
          <TabsTrigger value="presets">
            <LayoutGrid className="mr-1 h-3 w-3" />
            Layouts
          </TabsTrigger>
          <TabsTrigger value="layers">
            <Layers className="mr-1 h-3 w-3" />
            Layers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="presets" className="flex-1 overflow-hidden">
          <PresetsPanel />
        </TabsContent>

        <TabsContent value="layers" className="flex-1 overflow-hidden">
          <LayerTreePanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PresetsPanel() {
  const applyPreset = useEditorStore((s) => s.applyPreset);
  const presets = registry.getAllPresets();

  const categories = [
    { id: "simple", label: "Simple" },
    { id: "marketing", label: "Marketing" },
    { id: "minimal", label: "Minimal" },
  ] as const;

  return (
    <ScrollArea className="h-full">
      <div className="p-3 space-y-4">
        <p className="text-xs text-muted-foreground">
          Choose a layout to get started quickly
        </p>

        {categories.map((cat) => {
          const catPresets = presets.filter((p) => p.category === cat.id);
          if (catPresets.length === 0) return null;
          return (
            <div key={cat.id} className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {cat.label}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {catPresets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset.id)}
                    className="group flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-colors hover:border-primary/50 hover:bg-muted/50"
                  >
                    {/* Preset thumbnail — mini preview of layers */}
                    <div className="flex h-16 w-full items-center justify-center rounded bg-muted/50">
                      <PresetThumbnail layers={preset.layers.map((l) => l.type)} />
                    </div>
                    <span className="text-[10px] font-medium leading-tight">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}

function PresetThumbnail({ layers }: { layers: LayerType[] }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      {layers.slice(0, 4).map((type, i) => {
        const Icon = LAYER_ICONS[type];
        return (
          <div key={i} className="flex items-center gap-1">
            <Icon className="h-2.5 w-2.5 text-muted-foreground" />
            <span className="text-[8px] text-muted-foreground capitalize">
              {type}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function LayerTreePanel() {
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
        <Layers className="mb-2 h-8 w-8 text-muted-foreground/50" />
        <p className="text-sm text-muted-foreground">No layers</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Apply a layout preset to add layers
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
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
                  ? "bg-primary/10 text-foreground"
                  : "hover:bg-muted/50 text-muted-foreground"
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
                  className="rounded p-0.5 hover:bg-muted"
                >
                  {layer.visible ? (
                    <Eye className="h-3 w-3" />
                  ) : (
                    <EyeOff className="h-3 w-3" />
                  )}
                </button>
                <button
                  onClick={() => toggleLayerLock(layer.id)}
                  className="rounded p-0.5 hover:bg-muted"
                >
                  {layer.locked ? (
                    <Lock className="h-3 w-3" />
                  ) : (
                    <Unlock className="h-3 w-3" />
                  )}
                </button>
                <button
                  onClick={() => removeLayer(layer.id)}
                  className="rounded p-0.5 hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
