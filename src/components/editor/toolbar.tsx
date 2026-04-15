"use client";

import { useEditorStore } from "@/stores/editor-store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  ArrowLeft,
  Save,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { ExportDialog } from "./export-dialog";
import { LocalizeDialog } from "./localize-dialog";

export function Toolbar() {
  const zoomLevel = useEditorStore((s) => s.zoomLevel);
  const setZoomLevel = useEditorStore((s) => s.setZoomLevel);
  const isDirty = useEditorStore((s) => s.isDirty);
  const isSaving = useEditorStore((s) => s.isSaving);
  const projectName = useEditorStore((s) => s.projectName);

  const handleUndo = () => useEditorStore.temporal.getState().undo();
  const handleRedo = () => useEditorStore.temporal.getState().redo();

  return (
    <div className="flex h-12 items-center justify-between border-b bg-card px-3">
      <div className="flex items-center gap-2">
        <Link href="/projects">
          <Button variant="ghost" size="icon-sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <span className="text-sm font-medium">{projectName}</span>
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" onClick={handleUndo}>
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={handleRedo}>
          <Redo2 className="h-4 w-4" />
        </Button>

        <div className="mx-2 h-4 w-px bg-border" />

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setZoomLevel(Math.max(25, zoomLevel - 25))}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <div className="w-24">
          <Slider
            value={zoomLevel}
            onValueChange={(v) => setZoomLevel(typeof v === "number" ? v : v[0])}
            min={25}
            max={200}
            step={5}
          />
        </div>
        <span className="w-10 text-center text-xs text-muted-foreground">
          {zoomLevel}%
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <LocalizeDialog />
        <ExportDialog />
        <div className="mx-1 h-4 w-px bg-border" />
        {isSaving ? (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Loader2 className="h-3 w-3 animate-spin" />
            Saving...
          </span>
        ) : isDirty ? (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Save className="h-3 w-3" />
            Unsaved
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">Saved</span>
        )}
      </div>
    </div>
  );
}
