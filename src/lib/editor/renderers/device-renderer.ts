import { Canvas, Rect, Circle, FabricObject } from "fabric";
import type { LayerRenderer, DeviceConfig, Layer } from "../types";
import { registry } from "../registry";
import { computeDeviceBounds } from "../utils/device-bounds";

function getLayerObjects(canvas: Canvas, layerId: string): FabricObject[] {
  return canvas.getObjects().filter(
    (obj) => (obj as unknown as Record<string, string>).__layer_id__ === layerId
  );
}

function tagObject(obj: FabricObject, layerId: string): void {
  (obj as unknown as Record<string, string>).__layer_id__ = layerId;
  obj.set({ selectable: false, evented: false });
}

const deviceRenderer: LayerRenderer<"device"> = {
  type: "device",

  create(canvas: Canvas, layer: Layer<"device">) {
    const config = layer.config;
    if (config.frameDesign === "none") return;

    const bounds = computeDeviceBounds(config);
    if (!bounds) return;

    const { frame, screen, scaleFactor } = bounds;
    const bodyColor = config.frameColor || "#1a1a1a";
    const bezelColor = "#111111";
    const accentColor = "#333333";
    const origin = { originX: "left" as const, originY: "top" as const };

    // Outer body
    const outer = new Rect({
      ...origin,
      left: frame.left,
      top: frame.top,
      width: frame.width,
      height: frame.height,
      rx: 54 * scaleFactor,
      ry: 54 * scaleFactor,
      fill: bodyColor,
      stroke: accentColor,
      strokeWidth: 2 * scaleFactor,
    });
    tagObject(outer, layer.id);

    // Inner bezel
    const bezelInset = 6 * scaleFactor;
    const inner = new Rect({
      ...origin,
      left: frame.left + bezelInset,
      top: frame.top + bezelInset,
      width: frame.width - bezelInset * 2,
      height: frame.height - bezelInset * 2,
      rx: 50 * scaleFactor,
      ry: 50 * scaleFactor,
      fill: bezelColor,
    });
    tagObject(inner, layer.id);

    // Screen area (white)
    const screenRect = new Rect({
      ...origin,
      left: screen.left,
      top: screen.top,
      width: screen.width,
      height: screen.height,
      rx: screen.rx,
      ry: screen.ry,
      fill: "#ffffff",
    });
    tagObject(screenRect, layer.id);

    // Dynamic island (centered horizontally in frame, near top)
    const islandW = 120 * scaleFactor;
    const islandH = 28 * scaleFactor;
    const islandLeft = frame.left + (frame.width - islandW) / 2;
    const islandTop = frame.top + 22 * scaleFactor;
    const island = new Rect({
      ...origin,
      left: islandLeft,
      top: islandTop,
      width: islandW,
      height: islandH,
      rx: 14 * scaleFactor,
      ry: 14 * scaleFactor,
      fill: "#000000",
    });
    tagObject(island, layer.id);

    // Camera (centered in dynamic island)
    const camRadius = 5 * scaleFactor;
    const cam = new Circle({
      ...origin,
      left: islandLeft + islandW / 2 - camRadius,
      top: islandTop + islandH / 2 - camRadius,
      radius: camRadius,
      fill: "#1a1a2e",
      stroke: accentColor,
      strokeWidth: 0.5 * scaleFactor,
    });
    tagObject(cam, layer.id);

    // Home indicator
    const homeW = 140 * scaleFactor;
    const homeH = 4 * scaleFactor;
    const home = new Rect({
      ...origin,
      left: frame.left + (frame.width - homeW) / 2,
      top: frame.top + frame.height - 40 * scaleFactor,
      width: homeW,
      height: homeH,
      rx: 2 * scaleFactor,
      ry: 2 * scaleFactor,
      fill: accentColor,
    });
    tagObject(home, layer.id);

    // Add all parts in order (outer body first, details last)
    const parts = [outer, inner, screenRect, island, cam, home];
    parts.forEach((p) => canvas.add(p));

    canvas.backgroundColor = "transparent";
  },

  update(canvas: Canvas, layer: Layer<"device">, changes: Partial<DeviceConfig>) {
    if (
      changes.deviceSlug !== undefined ||
      changes.frameDesign !== undefined ||
      changes.frameColor !== undefined ||
      changes.orientation !== undefined ||
      changes.scale !== undefined ||
      changes.verticalPosition !== undefined
    ) {
      this.remove(canvas, layer.id);
      this.create(canvas, layer);
    }
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
    canvas.backgroundColor = "#ffffff";
  },
};

registry.registerRenderer(deviceRenderer);
export default deviceRenderer;
