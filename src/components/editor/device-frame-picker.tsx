"use client";

import { useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { DEVICE_FRAMES } from "@/lib/constants/devices";
import {
  applyDeviceFrame,
  removeDeviceFrame,
} from "@/lib/fabric/device-frames";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Smartphone, Tablet, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function DeviceFramePicker() {
  const canvas = useEditorStore((s) => s.canvas);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [tab, setTab] = useState<"ios" | "android">("ios");

  const handleSelectDevice = async (slug: string) => {
    if (!canvas) return;

    if (slug === activeSlug) {
      removeDeviceFrame(canvas);
      setActiveSlug(null);
      return;
    }

    const device = DEVICE_FRAMES.find((d) => d.slug === slug);
    if (!device) return;

    await applyDeviceFrame(canvas, device);
    setActiveSlug(slug);
  };

  const handleClear = () => {
    if (!canvas) return;
    removeDeviceFrame(canvas);
    setActiveSlug(null);
  };

  const filteredDevices = DEVICE_FRAMES.filter((d) => d.platform === tab);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">
          Device Frame
        </p>
        {activeSlug && (
          <Button variant="ghost" size="icon-xs" onClick={handleClear}>
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      <div className="flex gap-1">
        <button
          onClick={() => setTab("ios")}
          className={cn(
            "flex-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
            tab === "ios"
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted/50"
          )}
        >
          iOS
        </button>
        <button
          onClick={() => setTab("android")}
          className={cn(
            "flex-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
            tab === "android"
              ? "bg-muted text-foreground"
              : "text-muted-foreground hover:bg-muted/50"
          )}
        >
          Android
        </button>
      </div>

      <ScrollArea className="max-h-48">
        <div className="space-y-1">
          {filteredDevices.map((device) => (
            <button
              key={device.slug}
              onClick={() => handleSelectDevice(device.slug)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                activeSlug === device.slug
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50"
              )}
            >
              {device.deviceType === "phone" ? (
                <Smartphone className="h-4 w-4 shrink-0" />
              ) : (
                <Tablet className="h-4 w-4 shrink-0" />
              )}
              <span className="truncate">{device.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {device.exportWidth}x{device.exportHeight}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
