"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { AnyLayer, ScreenshotConfig } from "@/lib/editor/types";
import { ImagePlus } from "lucide-react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<ScreenshotConfig>) => void;
}

export function ScreenshotPanel({ layer, onChange }: Props) {
  const config = layer.config as ScreenshotConfig;

  const handleUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        onChange({ imageUrl: ev.target?.result as string });
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  return (
    <div className="space-y-4">
      <Button variant="outline" className="w-full" onClick={handleUpload}>
        <ImagePlus className="mr-2 h-4 w-4" />
        {config.imageUrl ? "Change Screenshot" : "Add Screenshot"}
      </Button>

      {config.imageUrl && (
        <>
          <div className="overflow-hidden rounded-md border">
            <img
              src={config.imageUrl}
              alt="Screenshot preview"
              className="h-32 w-full object-contain bg-muted/50"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Fit</Label>
            <div className="flex gap-1">
              {(["contain", "cover", "stretch"] as const).map((fit) => (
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

          <div className="space-y-2">
            <Label className="text-xs">Vertical Position</Label>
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
        </>
      )}
    </div>
  );
}
