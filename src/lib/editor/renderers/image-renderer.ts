import { Canvas, Rect, FabricImage, FabricObject } from "fabric";
import type {
  LayerRenderer,
  ImageConfig,
  Layer,
  DeviceConfig,
} from "../types";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "../types";
import { registry } from "../registry";
import { computeDeviceBounds } from "../utils/device-bounds";

function getLayerObjects(canvas: Canvas, layerId: string): FabricObject[] {
  return canvas
    .getObjects()
    .filter(
      (obj) =>
        (obj as unknown as Record<string, string>).__layer_id__ === layerId
    );
}

function tagObject(obj: FabricObject, layerId: string): void {
  (obj as unknown as Record<string, string>).__layer_id__ = layerId;
}

/**
 * Find the visible device layer config from the current slide.
 * Imported lazily at call time to avoid circular module-level dependency.
 */
function findDeviceConfig(): DeviceConfig | null {
  // Dynamic import of store at runtime (not module scope) avoids circular deps
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { useEditorStore } = require("@/stores/editor-store") as {
    useEditorStore: {
      getState: () => {
        slides: { layers: { type: string; visible: boolean; config: unknown }[] }[];
        activeSlideIndex: number;
      };
    };
  };
  const state = useEditorStore.getState();
  const slide = state.slides[state.activeSlideIndex];
  if (!slide) return null;
  const deviceLayer = slide.layers.find(
    (l) => l.type === "device" && l.visible
  );
  return deviceLayer ? (deviceLayer.config as DeviceConfig) : null;
}

const imageRenderer: LayerRenderer<"image"> = {
  type: "image",

  async create(canvas: Canvas, layer: Layer<"image">) {
    const config = layer.config;
    if (!config.imageUrl) return;

    try {
      const img = await FabricImage.fromURL(config.imageUrl);

      // Determine target area: device screen or full canvas
      const deviceConfig = config.clipToDevice !== false ? findDeviceConfig() : null;
      const bounds =
        deviceConfig && deviceConfig.frameDesign !== "none"
          ? computeDeviceBounds(deviceConfig)
          : null;

      let targetX: number,
        targetY: number,
        targetW: number,
        targetH: number;

      if (bounds) {
        targetX = bounds.screen.left;
        targetY = bounds.screen.top;
        targetW = bounds.screen.width;
        targetH = bounds.screen.height;
      } else {
        targetX = 0;
        targetY = 0;
        targetW = CANVAS_WIDTH;
        targetH = CANVAS_HEIGHT;
      }

      // Calculate scale based on fit mode
      let scaleX: number, scaleY: number;
      if (config.fit === "cover") {
        const s = Math.max(
          targetW / (img.width || 1),
          targetH / (img.height || 1)
        );
        scaleX = s;
        scaleY = s;
      } else if (config.fit === "stretch") {
        scaleX = targetW / (img.width || 1);
        scaleY = targetH / (img.height || 1);
      } else {
        // contain
        const s = Math.min(
          targetW / (img.width || 1),
          targetH / (img.height || 1)
        );
        scaleX = s;
        scaleY = s;
      }

      img.set({ scaleX, scaleY });

      // Position within target area
      const scaledW = (img.width || 0) * scaleX;
      const scaledH = (img.height || 0) * scaleY;

      // Center horizontally within target
      img.set({ left: targetX + (targetW - scaledW) / 2 });

      // Vertical position within target
      switch (config.verticalPosition) {
        case "top":
          img.set({ top: targetY });
          break;
        case "bottom":
          img.set({ top: targetY + targetH - scaledH });
          break;
        default:
          img.set({ top: targetY + (targetH - scaledH) / 2 });
      }

      img.set({
        selectable: false,
        evented: false,
        originX: "left",
        originY: "top",
      });

      // Clip to device screen bounds if rendering inside device
      if (bounds) {
        const clipRect = new Rect({
          left: bounds.screen.left,
          top: bounds.screen.top,
          width: bounds.screen.width,
          height: bounds.screen.height,
          rx: bounds.screen.rx,
          ry: bounds.screen.ry,
          originX: "left",
          originY: "top",
          absolutePositioned: true,
        });
        img.clipPath = clipRect;
      }

      tagObject(img, layer.id);
      canvas.add(img);
    } catch (err) {
      console.error("Failed to load image:", err);
    }
  },

  update(
    canvas: Canvas,
    layer: Layer<"image">,
    changes: Partial<ImageConfig>
  ) {
    if (
      changes.clipToDevice !== undefined ||
      changes.imageUrl !== undefined ||
      changes.fit !== undefined ||
      changes.verticalPosition !== undefined
    ) {
      this.remove(canvas, layer.id);
      this.create(canvas, layer);
    }
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
  },
};

registry.registerRenderer(imageRenderer);
export default imageRenderer;
