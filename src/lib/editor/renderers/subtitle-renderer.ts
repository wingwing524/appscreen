import { Canvas, FabricText, FabricObject } from "fabric";
import type { LayerRenderer, SubtitleConfig, Layer } from "../types";
import { CANVAS_WIDTH } from "../types";
import { registry } from "../registry";

function getLayerObjects(canvas: Canvas, layerId: string): FabricObject[] {
  return canvas.getObjects().filter(
    (obj) => (obj as unknown as Record<string, string>).__layer_id__ === layerId
  );
}

function tagObject(obj: FabricObject, layerId: string): void {
  (obj as unknown as Record<string, string>).__layer_id__ = layerId;
}

const subtitleRenderer: LayerRenderer<"subtitle"> = {
  type: "subtitle",

  create(canvas: Canvas, layer: Layer<"subtitle">) {
    const config = layer.config;
    const w = CANVAS_WIDTH;

    const text = new FabricText(config.text, {
      left: w / 2,
      top: 150,
      originX: "center",
      originY: "top",
      fontSize: config.fontSize,
      fontFamily: config.fontFamily,
      fontWeight: config.fontWeight as string,
      fill: config.color,
      textAlign: config.textAlign,
    });

    // Auto-scale if text is wider than canvas
    const textWidth = text.width || 0;
    const maxWidth = w - 60;
    if (textWidth > maxWidth) {
      const scale = maxWidth / textWidth;
      text.set({ scaleX: scale, scaleY: scale });
    }

    tagObject(text, layer.id);
    canvas.add(text);
  },

  update(canvas: Canvas, layer: Layer<"subtitle">, changes: Partial<SubtitleConfig>) {
    this.remove(canvas, layer.id);
    this.create(canvas, { ...layer, config: { ...layer.config, ...changes } });
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
  },
};

registry.registerRenderer(subtitleRenderer);
export default subtitleRenderer;
