"use client";

import { useState } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  IOS_EXPORT_PRESETS,
  ANDROID_EXPORT_PRESETS,
} from "@/lib/constants/export-presets";
import {
  exportSingleImage,
  exportMultipleImages,
  downloadDataUrl,
  downloadBlob,
} from "@/lib/fabric/export";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { ExportPreset } from "@/types/editor";

export function ExportDialog() {
  const canvas = useEditorStore((s) => s.canvas);
  const platform = useEditorStore((s) => s.platform);
  const [open, setOpen] = useState(false);
  const [selectedPresets, setSelectedPresets] = useState<Set<string>>(
    new Set()
  );
  const [format, setFormat] = useState<"png" | "jpeg">("png");
  const [exporting, setExporting] = useState(false);

  const presets =
    platform === "android"
      ? ANDROID_EXPORT_PRESETS
      : platform === "both"
        ? [...IOS_EXPORT_PRESETS, ...ANDROID_EXPORT_PRESETS]
        : IOS_EXPORT_PRESETS;

  const togglePreset = (slug: string) => {
    setSelectedPresets((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  const handleExport = async () => {
    if (!canvas || selectedPresets.size === 0) return;

    setExporting(true);
    try {
      const selected = presets.filter((p) => selectedPresets.has(p.slug));

      // Deduct credits first
      const projectId = useEditorStore.getState().projectId;
      if (projectId) {
        const creditRes = await fetch(
          `/api/projects/${projectId}/export`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ presetCount: selected.length }),
          }
        );

        if (!creditRes.ok) {
          const err = await creditRes.json();
          if (creditRes.status === 402) {
            toast.error(
              `Insufficient credits. Need ${err.required}, have ${err.balance}.`
            );
            return;
          }
          throw new Error(err.error || "Export failed");
        }
      }

      // Proceed with client-side export
      if (selected.length === 1) {
        const preset = selected[0];
        const dataUrl = exportSingleImage(canvas, preset, {
          format,
          quality: format === "jpeg" ? 0.92 : 1,
        });
        const ext = format === "jpeg" ? "jpg" : "png";
        downloadDataUrl(
          dataUrl,
          `screenshot_${preset.width}x${preset.height}.${ext}`
        );
        toast.success("Screenshot exported");
      } else {
        const blob = await exportMultipleImages(canvas, selected, {
          format,
          quality: format === "jpeg" ? 0.92 : 1,
        });
        downloadBlob(blob, "screenshots.zip");
        toast.success(`${selected.length} screenshots exported`);
      }

      setOpen(false);
    } catch (err) {
      console.error("Export failed:", err);
      toast.error("Export failed");
    } finally {
      setExporting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        }
      />
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Export Screenshots</DialogTitle>
          <DialogDescription>
            Select the dimensions you want to export.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Label className="text-sm">Format:</Label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFormat("png")}
                  className={`rounded-md border px-3 py-1 text-xs font-medium ${
                    format === "png"
                      ? "bg-muted border-foreground/20"
                      : "hover:bg-muted/50"
                  }`}
                >
                  PNG
                </button>
                <button
                  onClick={() => setFormat("jpeg")}
                  className={`rounded-md border px-3 py-1 text-xs font-medium ${
                    format === "jpeg"
                      ? "bg-muted border-foreground/20"
                      : "hover:bg-muted/50"
                  }`}
                >
                  JPEG
                </button>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const required = presets.filter((p) => p.required).map((p) => p.slug);
                setSelectedPresets(new Set(required));
              }}
            >
              Select all required
            </Button>
          </div>

          {platform !== "android" && (
            <PresetGroup
              title="iOS App Store"
              presets={IOS_EXPORT_PRESETS}
              selected={selectedPresets}
              onToggle={togglePreset}
            />
          )}

          {platform !== "ios" && (
            <PresetGroup
              title="Google Play Store"
              presets={ANDROID_EXPORT_PRESETS}
              selected={selectedPresets}
              onToggle={togglePreset}
            />
          )}

          {platform === "ios" && (
            <PresetGroup
              title="iOS App Store"
              presets={IOS_EXPORT_PRESETS}
              selected={selectedPresets}
              onToggle={togglePreset}
            />
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={exporting || selectedPresets.size === 0}
          >
            {exporting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Export {selectedPresets.size > 0 && `(${selectedPresets.size})`}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PresetGroup({
  title,
  presets,
  selected,
  onToggle,
}: {
  title: string;
  presets: ExportPreset[];
  selected: Set<string>;
  onToggle: (slug: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{title}</p>
      <div className="space-y-1">
        {presets.map((preset) => (
          <label
            key={preset.slug}
            className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted/50"
          >
            <div className="flex items-center gap-2">
              <Switch
                checked={selected.has(preset.slug)}
                onCheckedChange={() => onToggle(preset.slug)}
              />
              <span className="text-sm">{preset.name}</span>
              {preset.required && (
                <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                  Required
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {preset.width}x{preset.height}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
