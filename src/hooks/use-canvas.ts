"use client";

import { useEffect, useRef, useCallback } from "react";
import { Canvas, FabricObject } from "fabric";
import { useEditorStore, type SelectedObjectProps } from "@/stores/editor-store";

// Global flag to suppress snapshots during loadFromJSON
let isLoadingCanvas = false;

export function setCanvasLoading(loading: boolean) {
  isLoadingCanvas = loading;
}

function extractObjectProps(obj: FabricObject): SelectedObjectProps {
  const base: SelectedObjectProps = {
    id: (obj as unknown as Record<string, string>).id || "",
    type: obj.type || "object",
    left: Math.round(obj.left || 0),
    top: Math.round(obj.top || 0),
    width: Math.round((obj.width || 0) * (obj.scaleX || 1)),
    height: Math.round((obj.height || 0) * (obj.scaleY || 1)),
    scaleX: obj.scaleX || 1,
    scaleY: obj.scaleY || 1,
    angle: Math.round(obj.angle || 0),
    fill: typeof obj.fill === "string" ? obj.fill : "#000000",
    opacity: obj.opacity ?? 1,
  };

  if ("text" in obj) {
    const textObj = obj as FabricObject & {
      text?: string;
      fontSize?: number;
      fontFamily?: string;
      fontWeight?: string;
      fontStyle?: string;
      textAlign?: string;
      underline?: boolean;
      lineHeight?: number;
    };
    base.text = textObj.text;
    base.fontSize = textObj.fontSize;
    base.fontFamily = textObj.fontFamily;
    base.fontWeight = String(textObj.fontWeight || "normal");
    base.fontStyle = textObj.fontStyle || "normal";
    base.textAlign = textObj.textAlign;
    base.underline = textObj.underline || false;
    base.lineHeight = textObj.lineHeight || 1.2;
  }

  return base;
}

function isFrameId(id: string): boolean {
  return id.startsWith("__device_frame_") || id === "__screen_clip__";
}

export function useCanvas(canvasElementId: string) {
  const canvasRef = useRef<Canvas | null>(null);
  const {
    setCanvas,
    setSelection,
    clearSelection,
    updateSlideJSON,
    activeSlideIndex,
    markDirty,
  } = useEditorStore();

  const snapshotCanvas = useCallback(() => {
    if (isLoadingCanvas || !canvasRef.current) return;
    const json = canvasRef.current.toJSON() as Record<string, unknown>;
    updateSlideJSON(activeSlideIndex, json);
  }, [activeSlideIndex, updateSlideJSON]);

  useEffect(() => {
    const el = document.getElementById(canvasElementId) as HTMLCanvasElement;
    if (!el || canvasRef.current) return;

    const canvas = new Canvas(el, {
      width: 540,
      height: 960,
      backgroundColor: "#ffffff",
      selection: true,
      preserveObjectStacking: true,
    });

    canvas.on("object:added", (e) => {
      const obj = e.target;
      if (obj && !(obj as unknown as Record<string, string>).id) {
        (obj as unknown as Record<string, string>).id = crypto.randomUUID();
      }
      const objId = (obj as unknown as Record<string, string>).id || "";
      if (!isFrameId(objId)) {
        snapshotCanvas();
      }
    });

    canvas.on("object:removed", (e) => {
      const objId = (e.target as unknown as Record<string, string>)?.id || "";
      if (!isFrameId(objId)) {
        snapshotCanvas();
      }
    });

    canvas.on("selection:created", (e) => {
      const selected = e.selected;
      if (selected && selected.length > 0) {
        setSelection(
          selected.map((o) => (o as unknown as Record<string, string>).id || ""),
          extractObjectProps(selected[0])
        );
      }
    });

    canvas.on("selection:updated", (e) => {
      const selected = e.selected;
      if (selected && selected.length > 0) {
        setSelection(
          selected.map((o) => (o as unknown as Record<string, string>).id || ""),
          extractObjectProps(selected[0])
        );
      }
    });

    canvas.on("selection:cleared", () => {
      clearSelection();
    });

    canvas.on("object:modified", (e) => {
      if (e.target) {
        setSelection(
          [(e.target as unknown as Record<string, string>).id || ""],
          extractObjectProps(e.target)
        );
      }
      snapshotCanvas();
    });

    canvas.on("object:moving", (e) => {
      if (e.target) {
        setSelection(
          [(e.target as unknown as Record<string, string>).id || ""],
          extractObjectProps(e.target)
        );
      }
    });

    canvas.on("object:scaling", (e) => {
      if (e.target) {
        setSelection(
          [(e.target as unknown as Record<string, string>).id || ""],
          extractObjectProps(e.target)
        );
      }
    });

    canvas.on("object:rotating", (e) => {
      if (e.target) {
        setSelection(
          [(e.target as unknown as Record<string, string>).id || ""],
          extractObjectProps(e.target)
        );
      }
    });

    canvas.on("text:changed", () => {
      markDirty();
      snapshotCanvas();
    });

    canvasRef.current = canvas;
    setCanvas(canvas);

    return () => {
      canvas.dispose();
      canvasRef.current = null;
      setCanvas(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasElementId]);

  return canvasRef;
}
