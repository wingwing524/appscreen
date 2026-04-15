"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DEVICE_FRAMES } from "@/lib/constants/devices";
import type { AnyLayer, DeviceConfig } from "@/lib/editor/types";
import { useEditorStore } from "@/stores/editor-store";
import { ImagePlus, RefreshCw } from "lucide-react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<DeviceConfig>) => void;
}

export function DevicePanel({ layer, onChange }: Props) {
  const config = layer.config as DeviceConfig;
  const [showDeviceList, setShowDeviceList] = useState(false);

  const iosDevices = DEVICE_FRAMES.filter((d) => d.platform === "ios");
  const androidDevices = DEVICE_FRAMES.filter((d) => d.platform === "android");

  const handleAddScreenshot = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const imageUrl = ev.target?.result as string;
        const store = useEditorStore.getState();
        const slide = store.getActiveSlide();
        if (!slide) return;

        // Find existing image layer with clipToDevice=true, or create one
        const existingImageLayer = slide.layers.find(
          (l) => l.type === "image" && l.config && (l.config as { clipToDevice?: boolean }).clipToDevice !== false
        );

        if (existingImageLayer) {
          store.updateLayerConfig(existingImageLayer.id, { imageUrl });
        } else {
          store.addLayer("image", { imageUrl, clipToDevice: true, fit: "cover", verticalPosition: "center" });
        }
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  return (
    <div className="space-y-4">
      {/* Device type & Frame design row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label className="text-xs">Device type</Label>
          <select
            value={config.frameDesign}
            onChange={(e) =>
              onChange({
                frameDesign: e.target.value as DeviceConfig["frameDesign"],
              })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="dynamic">Dynamic Frame</option>
            <option value="flat">Flat Frame</option>
            <option value="none">No Frame</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Frame design</Label>
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground">Edit frame</span>
            <input
              type="color"
              value={config.frameColor}
              onChange={(e) => onChange({ frameColor: e.target.value })}
              className="h-7 w-7 cursor-pointer rounded border"
            />
          </div>
        </div>
      </div>

      {/* Orientation & Fit row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label className="text-xs">Device orientation</Label>
          <select
            value={config.orientation}
            onChange={(e) =>
              onChange({
                orientation: e.target.value as DeviceConfig["orientation"],
              })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Fit</Label>
          <select
            value={config.fit}
            onChange={(e) =>
              onChange({ fit: e.target.value as DeviceConfig["fit"] })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="contain">Contain</option>
            <option value="cover">Cover</option>
          </select>
        </div>
      </div>

      {/* Vertical Position & Corner Rounding row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label className="text-xs">Vertical position</Label>
          <select
            value={config.verticalPosition}
            onChange={(e) =>
              onChange({
                verticalPosition: e.target.value as DeviceConfig["verticalPosition"],
              })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="top">Top</option>
            <option value="center">Center</option>
            <option value="bottom">Bottom</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Corner rounding</Label>
          <select
            value={String(config.cornerRounding)}
            onChange={(e) => {
              const v = e.target.value;
              onChange({
                cornerRounding: v === "auto" ? "auto" : v === "none" ? "none" : Number(v),
              });
            }}
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="auto">Auto</option>
            <option value="none">None</option>
          </select>
        </div>
      </div>

      {/* Device Size */}
      <div className="space-y-1">
        <Label className="text-xs">
          Size: {Math.round((config.scale ?? 0.65) * 100)}%
        </Label>
        <input
          type="range"
          min="40"
          max="100"
          value={Math.round((config.scale ?? 0.65) * 100)}
          onChange={(e) =>
            onChange({ scale: parseInt(e.target.value) / 100 })
          }
          className="w-full accent-primary"
        />
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="default" size="sm" onClick={handleAddScreenshot}>
          <ImagePlus className="mr-1.5 h-3.5 w-3.5" />
          Add screenshots
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowDeviceList(!showDeviceList)}
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
          Change device
        </Button>
      </div>

      {/* Device selector (toggleable) */}
      {showDeviceList && (
        <div className="space-y-1">
          <Label className="text-xs">Device model</Label>
          <select
            value={config.deviceSlug}
            onChange={(e) => {
              onChange({ deviceSlug: e.target.value });
              setShowDeviceList(false);
            }}
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
          >
            <optgroup label="iOS">
              {iosDevices.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Android">
              {androidDevices.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      )}
    </div>
  );
}
