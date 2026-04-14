"use client";

import { useEffect } from "react";
import { useEditorStore } from "@/stores/editor-store";
import { FabricObject, Textbox } from "fabric";

export function useKeyboardShortcuts() {
  const canvas = useEditorStore((s) => s.canvas);

  useEffect(() => {
    if (!canvas) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const activeObj = canvas.getActiveObject();
      if (activeObj instanceof Textbox && (activeObj as Textbox).isEditing) {
        return;
      }

      const isCtrl = e.ctrlKey || e.metaKey;

      // Ctrl+Z — Undo
      if (isCtrl && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        useEditorStore.temporal.getState().undo();
      }

      // Ctrl+Y or Ctrl+Shift+Z — Redo
      if (
        (isCtrl && e.key === "y") ||
        (isCtrl && e.key === "z" && e.shiftKey)
      ) {
        e.preventDefault();
        useEditorStore.temporal.getState().redo();
      }

      // Delete / Backspace
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        const active = canvas.getActiveObjects();
        if (active.length > 0) {
          active.forEach((obj) => canvas.remove(obj));
          canvas.discardActiveObject();
          canvas.requestRenderAll();
          useEditorStore.getState().clearSelection();
        }
      }

      // Ctrl+D — Duplicate
      if (isCtrl && e.key === "d") {
        e.preventDefault();
        const active = canvas.getActiveObject();
        if (active) {
          active.clone().then((cloned: FabricObject) => {
            cloned.set({
              left: (cloned.left || 0) + 20,
              top: (cloned.top || 0) + 20,
            });
            (cloned as unknown as Record<string, string>).id =
              crypto.randomUUID();
            canvas.add(cloned);
            canvas.setActiveObject(cloned);
            canvas.requestRenderAll();
          });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canvas]);
}
