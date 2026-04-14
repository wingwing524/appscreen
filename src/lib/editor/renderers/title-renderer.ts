import { Canvas, FabricText, FabricObject } from "fabric";
import type { LayerRenderer, TitleConfig, Layer } from "../types";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "../types";
import { registry } from "../registry";

function getLayerObjects(canvas: Canvas, layerId: string): FabricObject[] {
  return canvas.getObjects().filter(
    (obj) => (obj as unknown as Record<string, string>).__layer_id__ === layerId
  );
}

function tagObject(obj: FabricObject, layerId: string): void {
  (obj as unknown as Record<string, string>).__layer_id__ = layerId;
}

function getTopPosition(position: string, canvasHeight: number): number {
  switch (position) {
    case "top":
      return 80;
    case "middle":
      return canvasHeight / 2 - 40;
    case "bottom":
      return canvasHeight - 180;
    default:
      return 80;
  }
}

const titleRenderer: LayerRenderer<"title"> = {
  type: "title",

  create(canvas: Canvas, layer: Layer<"title">) {
    const config = layer.config;
    const w = CANVAS_WIDTH;
    const h = CANVAS_HEIGHT;
    const top = getTopPosition(config.position, h);

    const text = new FabricText(config.text, {
      left: w / 2,
      top,
      originX: "center",
      originY: "top",
      fontSize: config.fontSize,
      fontFamily: config.fontFamily,
      fontWeight: config.fontWeight as string,
      fontStyle: config.fontStyle,
      underline: config.underline,
      fill: config.color,
      textAlign: config.textAlign,
    });

    // Auto-scale if text is wider than canvas
    const textWidth = text.width || 0;
    const maxWidth = w - 80;
    if (textWidth > maxWidth) {
      const scale = maxWidth / textWidth;
      text.set({ scaleX: scale, scaleY: scale });
    }

    tagObject(text, layer.id);
    canvas.add(text);
  },

  update(canvas: Canvas, layer: Layer<"title">, changes: Partial<TitleConfig>) {
    const objects = getLayerObjects(canvas, layer.id);
    if (objects.length === 0) {
      this.create(canvas, layer);
      return;
    }
    // Recreate on any change for simplicity
    this.remove(canvas, layer.id);
    this.create(canvas, { ...layer, config: { ...layer.config, ...changes } });
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
  },
};

registry.registerRenderer(titleRenderer);
export default titleRenderer;
