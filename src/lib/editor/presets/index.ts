import { registry } from "../registry";
import type { LayoutPreset, AnyLayer } from "../types";
import { LAYER_DEFAULTS } from "../types";

function makePreset(
  id: string,
  name: string,
  description: string,
  category: LayoutPreset["category"],
  layers: Omit<AnyLayer, "id">[]
): LayoutPreset {
  return {
    id,
    name,
    description,
    thumbnail: "",
    category,
    layers,
    canvasWidth: 540,
    canvasHeight: 960,
  };
}

// ==========================================
// Simple Presets
// ==========================================

registry.registerPreset(
  makePreset("title-device", "Title + Device", "Headline with phone rising from bottom", "simple", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#667eea", gradientTo: "#764ba2" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.title, text: "Your App Name", fontSize: 44, position: "top" },
    },
    {
      type: "device",
      name: "Device Frame",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.65, verticalPosition: "bottom" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

registry.registerPreset(
  makePreset("title-subtitle-device", "Title + Subtitle + Device", "Full layout with headline, description, and device", "simple", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#4facfe", gradientTo: "#00f2fe" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.title, text: "Amazing Feature", fontSize: 40, position: "top" },
    },
    {
      type: "subtitle",
      name: "Subtitle",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.subtitle, text: "Discover what makes this app special" },
    },
    {
      type: "device",
      name: "Device Frame",
      visible: true,
      locked: false,
      order: 3,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 4,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

registry.registerPreset(
  makePreset("dark-elegant", "Dark Elegant", "Sophisticated dark theme with premium feel", "simple", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#1a1a2e", gradientTo: "#16213e" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.title,
        text: "Premium Experience",
        fontFamily: "Playfair Display, serif",
        fontSize: 44,
        position: "top",
      },
    },
    {
      type: "subtitle",
      name: "Subtitle",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.subtitle, text: "Crafted with attention to detail", color: "#ffffffaa" },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 3,
      config: { ...LAYER_DEFAULTS.device, scale: 0.60, verticalPosition: "bottom" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 4,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

registry.registerPreset(
  makePreset("bright-minimal", "Bright Minimal", "Clean white layout with centered device", "minimal", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "solid", solidColor: "#f8f9fa" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.title,
        text: "Simple & Clean",
        color: "#1a1a1a",
        fontSize: 42,
        position: "top",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.60, verticalPosition: "bottom", frameColor: "#2a2a2a" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

// ==========================================
// Marketing Presets
// ==========================================

registry.registerPreset(
  makePreset("marketing-hero", "Marketing Hero", "Bold headline with device showcase", "marketing", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#e94560", gradientTo: "#0f3460" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.title, text: "Get Started Today", fontSize: 48, position: "top" },
    },
    {
      type: "subtitle",
      name: "Subtitle",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.subtitle, text: "Join millions of happy users" },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 3,
      config: { ...LAYER_DEFAULTS.device, scale: 0.58, verticalPosition: "bottom" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 4,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

registry.registerPreset(
  makePreset("warm-gradient", "Warm Gradient", "Warm sunset tones with device showcase", "marketing", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#fa709a", gradientTo: "#fee140" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.title, text: "Feel the Warmth", fontSize: 46, position: "top" },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.65, verticalPosition: "bottom" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.screenshot,
    },
  ])
);

// ==========================================
// Minimal Presets
// ==========================================

registry.registerPreset(
  makePreset("fullbleed", "Full Bleed Screenshot", "Screenshot fills the entire canvas — no device frame", "minimal", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "solid", solidColor: "#000000" },
    },
    {
      type: "screenshot",
      name: "Screenshot",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.screenshot, fit: "cover" },
    },
  ])
);

registry.registerPreset(
  makePreset("title-only", "Title Only", "Bold headline on gradient background", "minimal", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#0f0c29", gradientTo: "#302b63" },
    },
    {
      type: "title",
      name: "Title",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.title, text: "Your Bold Statement", fontSize: 52, position: "middle" },
    },
  ])
);
