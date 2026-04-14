import { Canvas, Rect, Gradient, FabricImage, FabricObject } from "fabric";
import type { LayerRenderer, BackgroundConfig, Layer } from "../types";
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

const backgroundRenderer: LayerRenderer<"background"> = {
  type: "background",

  create(canvas: Canvas, layer: Layer<"background">) {
    const config = layer.config;
    const w = CANVAS_WIDTH;
    const h = CANVAS_HEIGHT;

    const rect = new Rect({
      left: 0,
      top: 0,
      width: w,
      height: h,
      originX: "left",
      originY: "top",
      selectable: false,
      evented: false,
      objectCaching: false,
    });

    tagObject(rect, layer.id);
    applyBackgroundFill(rect, config, w, h);

    canvas.add(rect);
  },

  update(canvas: Canvas, layer: Layer<"background">, changes: Partial<BackgroundConfig>) {
    const objects = getLayerObjects(canvas, layer.id);
    const rect = objects[0] as Rect;
    if (!rect) {
      this.create(canvas, layer);
      return;
    }

    const config = { ...layer.config, ...changes };
    applyBackgroundFill(rect, config, CANVAS_WIDTH, CANVAS_HEIGHT);
    canvas.requestRenderAll();
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
  },
};

function applyBackgroundFill(rect: Rect, config: BackgroundConfig, w: number, h: number): void {
  if (config.style === "solid") {
    rect.set("fill", config.solidColor);
  } else if (config.style === "gradient") {
    // Fabric.js v7 internally offsets gradient coords via _applyPatternGradientTransform
    // so we specify coords relative to the object's top-left (0,0) → (w,h)
    const coords =
      config.gradientDirection === "horizontal"
        ? { x1: 0, y1: 0, x2: w, y2: 0 }
        : config.gradientDirection === "diagonal"
          ? { x1: 0, y1: 0, x2: w, y2: h }
          : { x1: 0, y1: 0, x2: 0, y2: h }; // vertical (default)

    rect.set(
      "fill",
      new Gradient({
        type: "linear",
        coords,
        colorStops: [
          { offset: 0, color: config.gradientFrom },
          { offset: 1, color: config.gradientTo },
        ],
      })
    );
  }
  // Image backgrounds handled separately via ScreenshotRenderer pattern
}

registry.registerRenderer(backgroundRenderer);
export default backgroundRenderer;
