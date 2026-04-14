"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useEditorStore } from "@/stores/editor-store";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { useAutoSave } from "@/hooks/use-auto-save";
import { setCanvasLoading } from "@/hooks/use-canvas";
import { Toolbar } from "@/components/editor/toolbar";
import { EditorCanvas } from "@/components/editor/canvas";
import { SidebarLeft } from "@/components/editor/sidebar-left";
import { SidebarRight } from "@/components/editor/sidebar-right";
import { SlideNavigator } from "@/components/editor/slide-navigator";
import { Loader2 } from "lucide-react";

export default function EditorPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params.projectId;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const setProjectMeta = useEditorStore((s) => s.setProjectMeta);
  const setSlides = useEditorStore((s) => s.setSlides);
  const canvas = useEditorStore((s) => s.canvas);

  useKeyboardShortcuts();
  useAutoSave();

  useEffect(() => {
    async function loadProject() {
      try {
        const res = await fetch(`/api/projects/${projectId}`);
        if (!res.ok) {
          setError("Project not found");
          return;
        }

        const project = await res.json();
        setProjectMeta({
          projectId: project.id,
          projectName: project.name,
          platform: project.platform,
        });

        const slidesData = project.slides as Record<string, unknown>[];
        if (slidesData && slidesData.length > 0) {
          setSlides(
            slidesData.map((slideData, i) => {
              // Support both new format { layers, canvasJSON } and legacy format (raw canvas JSON)
              if (slideData && "canvasJSON" in slideData) {
                return {
                  id: `slide-${i}-${Date.now()}`,
                  layers: (slideData.layers as never[]) || [],
                  canvasJSON: slideData.canvasJSON as Record<string, unknown>,
                };
              }
              // Legacy format: the entire object is canvas JSON
              return {
                id: `slide-${i}-${Date.now()}`,
                layers: [],
                canvasJSON: slideData,
              };
            })
          );
        }
      } catch {
        setError("Failed to load project");
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [projectId, setProjectMeta, setSlides]);

  // Load first slide into canvas when canvas is ready and project loaded
  useEffect(() => {
    if (!canvas || loading) return;
    const slides = useEditorStore.getState().slides;
    const firstSlide = slides[0];
    if (firstSlide && Object.keys(firstSlide.canvasJSON).length > 0) {
      setCanvasLoading(true);
      canvas.loadFromJSON(firstSlide.canvasJSON).then(() => {
        canvas.requestRenderAll();
        setCanvasLoading(false);
      });
    }
  }, [canvas, loading]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <SidebarLeft />
        <div className="flex flex-1 flex-col">
          <EditorCanvas />
          <SlideNavigator />
        </div>
        <SidebarRight />
      </div>
    </div>
  );
}
