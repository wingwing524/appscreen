"use client";

import { useEffect } from "react";
import { useCanvas } from "@/hooks/use-canvas";
import { useEditorStore } from "@/stores/editor-store";

const CANVAS_ID = "screencraft-canvas";

export function EditorCanvas() {
  useCanvas(CANVAS_ID);
  const zoomLevel = useEditorStore((s) => s.zoomLevel);

  useEffect(() => {
    const canvas = useEditorStore.getState().canvas;
    if (canvas) {
      const zoom = zoomLevel / 100;
      canvas.setZoom(zoom);
      canvas.setDimensions({
        width: 540 * zoom,
        height: 960 * zoom,
      });
      canvas.requestRenderAll();
    }
  }, [zoomLevel]);

  return (
    <div className="flex flex-1 items-center justify-center overflow-auto bg-muted/30 p-8">
      <div
        className="shadow-lg"
        style={{
          border: "1px solid hsl(var(--border))",
          borderRadius: "4px",
        }}
      >
        <canvas id={CANVAS_ID} />
      </div>
    </div>
  );
}
