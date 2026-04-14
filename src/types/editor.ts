export interface SlideData {
  id: string;
  canvasJSON: Record<string, unknown>;
  thumbnail?: string;
  placeholders?: PlaceholderMeta[];
}

export interface PlaceholderMeta {
  id: string;
  type: "screenshot" | "title" | "subtitle" | "icon" | "background";
  label: string;
  description: string;
}

export interface ProjectSettings {
  targetDevice?: string;
  backgroundColor?: string;
  exportPresets?: string[];
}

export interface ExportPreset {
  name: string;
  slug: string;
  width: number;
  height: number;
  platform: "ios" | "android";
  required: boolean;
}

export interface DeviceFrame {
  slug: string;
  name: string;
  platform: "ios" | "android";
  deviceType: "phone" | "tablet" | "watch" | "laptop";
  exportWidth: number;
  exportHeight: number;
  frameImageUrl: string;
  screenOffset: { x: number; y: number };
  screenSize: { width: number; height: number };
  frameSize: { width: number; height: number };
  colors: { name: string; frameUrl: string }[];
}
