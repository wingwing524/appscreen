"use client";

import { useEditorStore } from "@/stores/editor-store";
import { setCanvasLoading } from "@/hooks/use-canvas";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function SlideNavigator() {
  const slides = useEditorStore((s) => s.slides);
  const activeSlideIndex = useEditorStore((s) => s.activeSlideIndex);
  const setActiveSlide = useEditorStore((s) => s.setActiveSlide);
  const addSlide = useEditorStore((s) => s.addSlide);
  const removeSlide = useEditorStore((s) => s.removeSlide);
  const canvas = useEditorStore((s) => s.canvas);
  const updateSlideJSON = useEditorStore((s) => s.updateSlideJSON);

  const handleSwitchSlide = (index: number) => {
    if (index === activeSlideIndex || !canvas) return;

    // Save current slide
    const currentJSON = canvas.toJSON() as Record<string, unknown>;
    updateSlideJSON(activeSlideIndex, currentJSON);

    // Load target slide
    const targetSlide = slides[index];
    setCanvasLoading(true);
    if (targetSlide && Object.keys(targetSlide.canvasJSON).length > 0) {
      canvas.loadFromJSON(targetSlide.canvasJSON).then(() => {
        canvas.requestRenderAll();
        setCanvasLoading(false);
      });
    } else {
      canvas.clear();
      canvas.backgroundColor = "#ffffff";
      canvas.requestRenderAll();
      setCanvasLoading(false);
    }

    setActiveSlide(index);
  };

  return (
    <div className="flex h-16 items-center gap-2 border-t bg-card px-3">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          onClick={() => handleSwitchSlide(index)}
          className={cn(
            "group relative flex h-10 w-16 items-center justify-center rounded border text-xs font-medium transition-colors",
            index === activeSlideIndex
              ? "border-foreground/30 bg-muted text-foreground"
              : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
          )}
        >
          {index + 1}
          {slides.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeSlide(index);
              }}
              className="absolute -right-1 -top-1 hidden h-4 w-4 items-center justify-center rounded-full bg-destructive text-destructive-foreground group-hover:flex"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </button>
      ))}

      {slides.length < 10 && (
        <Button variant="outline" size="icon-sm" onClick={addSlide}>
          <Plus className="h-4 w-4" />
        </Button>
      )}

      <span className="ml-auto text-xs text-muted-foreground">
        {activeSlideIndex + 1} / {slides.length}
      </span>
    </div>
  );
}
