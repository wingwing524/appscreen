import { Canvas, FabricText, FabricObject } from "fabric";
import type { LayerRenderer, TextConfig, Layer } from "../types";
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

async function ensureFontLoaded(fontFamily: string): Promise<void> {
  const family = fontFamily.split(",")[0].trim();
  if (document.fonts.check(`16px ${family}`)) return;
  try {
    await document.fonts.load(`16px ${family}`);
  } catch {
    // Font unavailable — Fabric will use fallback
  }
}

const textRenderer: LayerRenderer<"text"> = {
  type: "text",

  async create(canvas: Canvas, layer: Layer<"text">) {
    await ensureFontLoaded(layer.config.fontFamily);
    if (layer.config.includeSubtitle) {
      await ensureFontLoaded(layer.config.subtitleFontFamily);
    }
    const config = layer.config;
    const w = CANVAS_WIDTH;
    const h = CANVAS_HEIGHT;
    const top = getTopPosition(config.position, h);

    // Render title text
    const titleText = new FabricText(config.text, {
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
      selectable: false,
      evented: false,
    });

    // Auto-scale if text is wider than canvas
    const titleWidth = titleText.width || 0;
    const maxWidth = w - 80;
    if (titleWidth > maxWidth) {
      const scale = maxWidth / titleWidth;
      titleText.set({ scaleX: scale, scaleY: scale });
    }

    tagObject(titleText, layer.id);
    canvas.add(titleText);

    // Render subtitle text if enabled
    if (config.includeSubtitle && config.subtitleText) {
      const titleHeight = (titleText.height || 0) * (titleText.scaleY || 1);
      const subtitleTop = top + titleHeight + config.titleSubtitlePadding;

      const subtitleText = new FabricText(config.subtitleText, {
        left: w / 2,
        top: subtitleTop,
        originX: "center",
        originY: "top",
        fontSize: config.subtitleFontSize,
        fontFamily: config.subtitleFontFamily,
        fontWeight: config.subtitleFontWeight as string,
        fill: config.subtitleColor,
        textAlign: config.subtitleTextAlign,
        selectable: false,
        evented: false,
      });

      // Auto-scale subtitle
      const subtitleWidth = subtitleText.width || 0;
      const subtitleMaxWidth = w - 60;
      if (subtitleWidth > subtitleMaxWidth) {
        const scale = subtitleMaxWidth / subtitleWidth;
        subtitleText.set({ scaleX: scale, scaleY: scale });
      }

      tagObject(subtitleText, layer.id);
      canvas.add(subtitleText);
    }
  },

  update(canvas: Canvas, layer: Layer<"text">, changes: Partial<TextConfig>) {
    // Recreate on any change for simplicity (both title and subtitle may shift)
    this.remove(canvas, layer.id);
    this.create(canvas, { ...layer, config: { ...layer.config, ...changes } });
  },

  remove(canvas: Canvas, layerId: string) {
    const objects = getLayerObjects(canvas, layerId);
    objects.forEach((obj) => canvas.remove(obj));
  },
};

registry.registerRenderer(textRenderer);
export default textRenderer;
