"use client";

import { Label } from "@/components/ui/label";
import { DEVICE_FRAMES } from "@/lib/constants/devices";
import type { AnyLayer, DeviceConfig } from "@/lib/editor/types";
import { Smartphone, Tablet } from "lucide-react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<DeviceConfig>) => void;
}

export function DevicePanel({ layer, onChange }: Props) {
  const config = layer.config as DeviceConfig;

  const iosDevices = DEVICE_FRAMES.filter((d) => d.platform === "ios");
  const androidDevices = DEVICE_FRAMES.filter((d) => d.platform === "android");

  return (
    <div className="space-y-4">
      {/* Device selector */}
      <div className="space-y-2">
        <Label className="text-xs">Device</Label>
        <select
          value={config.deviceSlug}
          onChange={(e) => onChange({ deviceSlug: e.target.value })}
          className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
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

      {/* Frame design */}
      <div className="space-y-2">
        <Label className="text-xs">Frame Design</Label>
        <div className="flex gap-1">
          {(["dynamic", "flat", "none"] as const).map((design) => (
            <button
              key={design}
              onClick={() => onChange({ frameDesign: design })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.frameDesign === design
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {design}
            </button>
          ))}
        </div>
      </div>

      {/* Orientation */}
      <div className="space-y-2">
        <Label className="text-xs">Orientation</Label>
        <div className="flex gap-1">
          <button
            onClick={() => onChange({ orientation: "portrait" })}
            className={`flex flex-1 items-center justify-center gap-1 rounded-md border px-2 py-1 text-xs transition-colors ${
              config.orientation === "portrait"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted"
            }`}
          >
            <Smartphone className="h-3 w-3" />
            Portrait
          </button>
          <button
            onClick={() => onChange({ orientation: "landscape" })}
            className={`flex flex-1 items-center justify-center gap-1 rounded-md border px-2 py-1 text-xs transition-colors ${
              config.orientation === "landscape"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted"
            }`}
          >
            <Tablet className="h-3 w-3" />
            Landscape
          </button>
        </div>
      </div>

      {/* Frame color */}
      {config.frameDesign !== "none" && (
        <div className="space-y-2">
          <Label className="text-xs">Frame Color</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.frameColor}
              onChange={(e) => onChange({ frameColor: e.target.value })}
              className="h-8 w-8 cursor-pointer rounded border"
            />
            <div className="flex gap-1">
              {["#1a1a1a", "#2a2a2a", "#c0c0c0", "#f5f5f0", "#1d4ed8"].map(
                (c) => (
                  <button
                    key={c}
                    onClick={() => onChange({ frameColor: c })}
                    className={`h-6 w-6 rounded border transition-transform hover:scale-110 ${
                      config.frameColor === c ? "ring-2 ring-primary" : ""
                    }`}
                    style={{ backgroundColor: c }}
                  />
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Device Size */}
      <div className="space-y-2">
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
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>40%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Vertical Position */}
      <div className="space-y-2">
        <Label className="text-xs">Vertical position</Label>
        <div className="flex gap-1">
          {(["top", "center", "bottom"] as const).map((pos) => (
            <button
              key={pos}
              onClick={() => onChange({ verticalPosition: pos })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.verticalPosition === pos
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>

      {/* Fit */}
      <div className="space-y-2">
        <Label className="text-xs">Fit</Label>
        <div className="flex gap-1">
          {(["contain", "cover"] as const).map((fit) => (
            <button
              key={fit}
              onClick={() => onChange({ fit })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.fit === fit
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {fit}
            </button>
          ))}
        </div>
      </div>

      {/* Corner rounding */}
      <div className="space-y-2">
        <Label className="text-xs">Corner Rounding</Label>
        <div className="flex gap-1">
          {(["auto", "none"] as const).map((r) => (
            <button
              key={r}
              onClick={() => onChange({ cornerRounding: r })}
              className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                config.cornerRounding === r
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
