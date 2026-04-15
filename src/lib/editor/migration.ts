import type { SlideState, AnyLayer, TextConfig } from "./types";
import { LAYER_DEFAULTS } from "./types";

/**
 * Raw layer shape from the database — may contain old type strings
 * ("title", "subtitle", "screenshot") that no longer exist in LayerType.
 */
interface RawLayer {
  id: string;
  type: string;
  name: string;
  visible: boolean;
  locked: boolean;
  order: number;
  config: Record<string, unknown>;
}

interface RawSlide {
  id: string;
  layers: RawLayer[];
  canvasJSON: Record<string, unknown>;
}

/**
 * Migrates slides from the old layer schema (title, subtitle, screenshot)
 * to the new schema (text, image). Idempotent — safe to call multiple times.
 */
export function migrateSlides(slides: unknown[]): SlideState[] {
  if (!Array.isArray(slides)) return [];

  return slides.map((slide) => {
    const s = slide as RawSlide;
    if (!s.layers || !Array.isArray(s.layers)) {
      return { id: s.id || crypto.randomUUID(), layers: [], canvasJSON: s.canvasJSON || {} };
    }

    // Check if migration is needed
    const hasOldTypes = s.layers.some(
      (l) => l.type === "title" || l.type === "subtitle" || l.type === "screenshot"
    );
    if (!hasOldTypes) return s as unknown as SlideState;

    const newLayers: AnyLayer[] = [];
    const titleLayer = s.layers.find((l) => l.type === "title");
    const subtitleLayer = s.layers.find((l) => l.type === "subtitle");

    // Build merged text layer from title + subtitle
    if (titleLayer) {
      const tc = titleLayer.config;
      const sc = subtitleLayer?.config ?? null;

      const textConfig: TextConfig = {
        text: (tc.text as string) || LAYER_DEFAULTS.text.text,
        fontFamily: (tc.fontFamily as string) || LAYER_DEFAULTS.text.fontFamily,
        fontSize: (tc.fontSize as number) || LAYER_DEFAULTS.text.fontSize,
        fontWeight: (tc.fontWeight as string) || LAYER_DEFAULTS.text.fontWeight,
        fontStyle: (tc.fontStyle as "normal" | "italic") || LAYER_DEFAULTS.text.fontStyle,
        underline: (tc.underline as boolean) || false,
        color: (tc.color as string) || LAYER_DEFAULTS.text.color,
        textAlign: (tc.textAlign as "left" | "center" | "right") || LAYER_DEFAULTS.text.textAlign,
        position: (tc.position as "top" | "middle" | "bottom") || LAYER_DEFAULTS.text.position,
        includeSubtitle: !!sc,
        subtitleText: sc
          ? (sc.text as string) || LAYER_DEFAULTS.text.subtitleText
          : LAYER_DEFAULTS.text.subtitleText,
        subtitleFontFamily: sc
          ? (sc.fontFamily as string) || LAYER_DEFAULTS.text.subtitleFontFamily
          : LAYER_DEFAULTS.text.subtitleFontFamily,
        subtitleFontSize: sc
          ? (sc.fontSize as number) || LAYER_DEFAULTS.text.subtitleFontSize
          : LAYER_DEFAULTS.text.subtitleFontSize,
        subtitleFontWeight: sc
          ? (sc.fontWeight as string) || LAYER_DEFAULTS.text.subtitleFontWeight
          : LAYER_DEFAULTS.text.subtitleFontWeight,
        subtitleColor: sc
          ? (sc.color as string) || LAYER_DEFAULTS.text.subtitleColor
          : LAYER_DEFAULTS.text.subtitleColor,
        subtitleTextAlign: sc
          ? (sc.textAlign as "left" | "center" | "right") || LAYER_DEFAULTS.text.subtitleTextAlign
          : LAYER_DEFAULTS.text.subtitleTextAlign,
        titleRatio: LAYER_DEFAULTS.text.titleRatio,
        titleSubtitlePadding: LAYER_DEFAULTS.text.titleSubtitlePadding,
      };

      newLayers.push({
        id: titleLayer.id,
        type: "text",
        name: "Title & Subtitle",
        visible: titleLayer.visible,
        locked: titleLayer.locked,
        order: 0,
        config: textConfig,
      } as AnyLayer);
    }

    // Convert remaining layers
    for (const layer of s.layers) {
      if (layer.type === "title" || layer.type === "subtitle") continue;

      if (layer.type === "screenshot") {
        newLayers.push({
          ...layer,
          type: "image",
          name: layer.name === "Screenshot" ? "Image" : layer.name,
        } as unknown as AnyLayer);
      } else {
        // background, device — keep as-is
        newLayers.push(layer as unknown as AnyLayer);
      }
    }

    // Re-number orders
    const reordered = newLayers.map((l, i) => ({ ...l, order: i }));

    return {
      id: s.id,
      layers: reordered as AnyLayer[],
      canvasJSON: {},
    };
  });
}
