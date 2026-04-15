import type { Canvas as FabricCanvas } from "fabric";

// ==========================================
// Logical Canvas Dimensions (used by all renderers)
// ==========================================

export const CANVAS_WIDTH = 540;
export const CANVAS_HEIGHT = 960;

// ==========================================
// Layer Types
// ==========================================

export type LayerType =
  | "background"
  | "text"
  | "image"
  | "device";

// ==========================================
// Layer Multiplicity — which types allow multiple instances per slide
// ==========================================

export const LAYER_MULTIPLICITY: Record<LayerType, "single" | "multiple"> = {
  background: "single",
  text: "single",
  image: "multiple",
  device: "single",
};

// ==========================================
// Per-Layer Configs
// ==========================================

export interface BackgroundConfig {
  style: "solid" | "gradient" | "image";
  solidColor: string;
  gradientFrom: string;
  gradientTo: string;
  gradientDirection: "vertical" | "horizontal" | "diagonal";
  imageUrl: string;
  imagePosition: "center" | "top" | "bottom" | "stretch";
  panoramic: boolean;
}

export interface TextConfig {
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  fontStyle: "normal" | "italic";
  underline: boolean;
  color: string;
  textAlign: "left" | "center" | "right";
  position: "top" | "middle" | "bottom";
  includeSubtitle: boolean;
  subtitleText: string;
  subtitleFontFamily: string;
  subtitleFontSize: number;
  subtitleFontWeight: string;
  subtitleColor: string;
  subtitleTextAlign: "left" | "center" | "right";
  titleRatio: number;           // 50-100, % of allocated space for title
  titleSubtitlePadding: number; // px gap between title and subtitle
}

export interface ImageConfig {
  imageUrl: string;
  fit: "contain" | "cover" | "stretch";
  verticalPosition: "top" | "center" | "bottom";
  clipToDevice: boolean; // true = clip inside device screen, false = render on full canvas
}

export interface DeviceConfig {
  deviceSlug: string;
  orientation: "portrait" | "landscape";
  frameDesign: "dynamic" | "flat" | "none";
  frameColor: string;
  cornerRounding: "auto" | "none" | number;
  fit: "contain" | "cover";
  verticalPosition: "top" | "center" | "bottom";
  scale: number; // 0.4 – 1.0, device size relative to canvas
}

// Config union
export type LayerConfig =
  | BackgroundConfig
  | TextConfig
  | ImageConfig
  | DeviceConfig;

// Config map by type
export interface LayerConfigMap {
  background: BackgroundConfig;
  text: TextConfig;
  image: ImageConfig;
  device: DeviceConfig;
}

// ==========================================
// Layer Definition
// ==========================================

export interface LayerBase {
  id: string;
  type: LayerType;
  name: string;
  visible: boolean;
  locked: boolean;
  order: number;
}

export type Layer<T extends LayerType = LayerType> = LayerBase & {
  config: LayerConfigMap[T];
};

export type AnyLayer = {
  [K in LayerType]: Layer<K>;
}[LayerType];

// ==========================================
// Layout Preset
// ==========================================

export interface LayoutPreset {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: "simple" | "multi-device" | "marketing" | "minimal" | "fitness" | "finance" | "social" | "food" | "productivity" | "games" | "education";
  layers: Omit<AnyLayer, "id">[];
  canvasWidth: number;
  canvasHeight: number;
}

// ==========================================
// Slide with Structured Layers
// ==========================================

export interface SlideState {
  id: string;
  layers: AnyLayer[];
  canvasJSON: Record<string, unknown>;
}

// ==========================================
// Layer Renderer Interface
// ==========================================

export interface LayerRenderer<T extends LayerType = LayerType> {
  type: T;
  create(canvas: FabricCanvas, layer: Layer<T>): void | Promise<void>;
  update(canvas: FabricCanvas, layer: Layer<T>, changes: Partial<LayerConfigMap[T]>): void;
  remove(canvas: FabricCanvas, layerId: string): void;
}

// ==========================================
// Layer Panel Registration
// ==========================================

export interface LayerPanelRegistration<T extends LayerType = LayerType> {
  type: T;
  icon: string; // lucide icon name
  label: string;
  defaultConfig: LayerConfigMap[T];
  defaultName: string;
}

// ==========================================
// Defaults for each layer type
// ==========================================

export const LAYER_DEFAULTS: { [K in LayerType]: LayerConfigMap[K] } = {
  background: {
    style: "gradient",
    solidColor: "#1a1a2e",
    gradientFrom: "#667eea",
    gradientTo: "#764ba2",
    gradientDirection: "vertical",
    imageUrl: "",
    imagePosition: "center",
    panoramic: false,
  },
  text: {
    text: "Your Headline",
    fontFamily: "Poppins, sans-serif",
    fontSize: 36,
    fontWeight: "bold",
    fontStyle: "normal",
    underline: false,
    color: "#ffffff",
    textAlign: "center",
    position: "top",
    includeSubtitle: false,
    subtitleText: "Describe your app feature here",
    subtitleFontFamily: "Inter, sans-serif",
    subtitleFontSize: 20,
    subtitleFontWeight: "normal",
    subtitleColor: "#ffffffcc",
    subtitleTextAlign: "center",
    titleRatio: 75,
    titleSubtitlePadding: 8,
  },
  image: {
    imageUrl: "",
    fit: "contain",
    verticalPosition: "center",
    clipToDevice: true,
  },
  device: {
    deviceSlug: "iphone-16-pro-max",
    orientation: "portrait",
    frameDesign: "dynamic",
    frameColor: "#1a1a1a",
    cornerRounding: "auto",
    fit: "contain",
    verticalPosition: "center",
    scale: 0.65,
  },
};
