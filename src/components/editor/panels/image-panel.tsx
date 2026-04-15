"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { AnyLayer, ImageConfig } from "@/lib/editor/types";
import { ImagePlus, Sparkles } from "lucide-react";
import { BadgeComposer } from "../badge-composer";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<ImageConfig>) => void;
}

export function ImagePanel({ layer, onChange }: Props) {
  const config = layer.config as ImageConfig;
  const [showComposer, setShowComposer] = useState(false);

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
      {/* Image preview + controls */}
      {config.imageUrl && (
        <div className="flex gap-3">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-muted/30">
            <img
              src={config.imageUrl}
              alt="Image preview"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="space-y-1">
              <Label className="text-xs">Fit</Label>
              <select
                value={config.fit}
                onChange={(e) =>
                  onChange({ fit: e.target.value as ImageConfig["fit"] })
                }
                className="flex h-7 w-full rounded-md border border-input bg-background px-2 text-xs"
              >
                <option value="contain">Contain</option>
                <option value="cover">Cover</option>
                <option value="stretch">Stretch</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Vertical position</Label>
              <select
                value={config.verticalPosition}
                onChange={(e) =>
                  onChange({
                    verticalPosition: e.target.value as ImageConfig["verticalPosition"],
                  })
                }
                className="flex h-7 w-full rounded-md border border-input bg-background px-2 text-xs"
              >
                <option value="top">Top</option>
                <option value="center">Center</option>
                <option value="bottom">Bottom</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Clip to Device toggle */}
      {config.imageUrl && (
        <div className="flex items-center justify-between">
          <Label className="text-xs">Clip to Device</Label>
          <button
            onClick={() =>
              onChange({ clipToDevice: !(config.clipToDevice !== false) })
            }
            className={`relative h-5 w-9 rounded-full transition-colors ${
              config.clipToDevice !== false ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                config.clipToDevice !== false ? "translate-x-4" : ""
              }`}
            />
          </button>
        </div>
      )}

      {/* Action buttons */}
      <Button
        variant="default"
        size="sm"
        className="w-full"
        onClick={handleUpload}
      >
        <ImagePlus className="mr-2 h-3.5 w-3.5" />
        {config.imageUrl ? "Select images" : "Select images"}
      </Button>

      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => setShowComposer(!showComposer)}
      >
        <Sparkles className="mr-2 h-3.5 w-3.5" />
        Create Badges
      </Button>

      {showComposer && (
        <BadgeComposer
          onApply={(dataUrl) => {
            onChange({ imageUrl: dataUrl });
            setShowComposer(false);
          }}
          onCancel={() => setShowComposer(false)}
        />
      )}
    </div>
  );
}
