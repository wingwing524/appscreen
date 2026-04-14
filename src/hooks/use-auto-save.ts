"use client";

import { useEffect, useRef } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { toast } from "sonner";

export function useAutoSave() {
  const isDirty = useEditorStore((s) => s.isDirty);
  const isSaving = useEditorStore((s) => s.isSaving);
  const projectId = useEditorStore((s) => s.projectId);
  const slides = useEditorStore((s) => s.slides);
  const markSaving = useEditorStore((s) => s.markSaving);
  const markSaved = useEditorStore((s) => s.markSaved);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isDirty || isSaving || !projectId) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(async () => {
      markSaving();
      try {
        // Generate thumbnail from current canvas
        const canvas = useEditorStore.getState().canvas;
        let thumbnailUrl: string | undefined;
        if (canvas) {
          try {
            thumbnailUrl = canvas.toDataURL({
              format: "png",
              multiplier: 0.3,
              quality: 0.7,
            });
          } catch {
            // Thumbnail generation can fail silently
          }
        }

        const res = await fetch(`/api/projects/${projectId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slides: slides.map((s) => ({
              layers: s.layers,
              canvasJSON: s.canvasJSON,
            })),
            ...(thumbnailUrl ? { thumbnailUrl } : {}),
          }),
        });

        if (res.ok) {
          markSaved();
        } else {
          toast.error("Failed to save project");
          markSaved();
        }
      } catch {
        toast.error("Failed to save project");
        markSaved();
      }
    }, 3000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isDirty, isSaving, projectId, slides, markSaving, markSaved]);
}
