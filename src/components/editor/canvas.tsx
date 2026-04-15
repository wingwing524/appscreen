"use client";

import { useEffect, useRef } from "react";
import { useCanvas } from "@/hooks/use-canvas";
import { useEditorStore } from "@/stores/editor-store";

const CANVAS_ID = "screencraft-canvas";

export function EditorCanvas() {
  useCanvas(CANVAS_ID);
  const zoomLevel = useEditorStore((s) => s.zoomLevel);
  const containerRef = useRef<HTMLDivElement>(null);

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

  // Middle-mouse / scroll-wheel panning (Figma-style)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Scroll to pan the viewport
      e.preventDefault();
      container.scrollLeft += e.deltaX || 0;
      container.scrollTop += e.deltaY || 0;
    };

    // Middle-mouse drag to pan
    let isPanning = false;
    let startX = 0;
    let startY = 0;
    let scrollStartX = 0;
    let scrollStartY = 0;

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 1) {
        // Middle mouse button
        e.preventDefault();
        isPanning = true;
        startX = e.clientX;
        startY = e.clientY;
        scrollStartX = container.scrollLeft;
        scrollStartY = container.scrollTop;
        container.style.cursor = "grabbing";
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isPanning) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      container.scrollLeft = scrollStartX - dx;
      container.scrollTop = scrollStartY - dy;
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button === 1 && isPanning) {
        isPanning = false;
        container.style.cursor = "";
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-1 items-center justify-center overflow-auto bg-muted/30 p-8"
    >
      <div
        className="shrink-0 shadow-lg"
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
