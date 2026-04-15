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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.text, text: "Your App Name", fontSize: 44, position: "top", includeSubtitle: false },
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
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Amazing Feature",
        fontSize: 40,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Discover what makes this app special",
      },
    },
    {
      type: "device",
      name: "Device Frame",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Premium Experience",
        fontFamily: "Playfair Display, serif",
        fontSize: 44,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Crafted with attention to detail",
        subtitleColor: "#ffffffaa",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.60, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Simple & Clean",
        color: "#1a1a1a",
        fontSize: 42,
        position: "top",
        includeSubtitle: false,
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
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Get Started Today",
        fontSize: 48,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Join millions of happy users",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.58, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.text, text: "Feel the Warmth", fontSize: 46, position: "top", includeSubtitle: false },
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
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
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
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.image, fit: "cover" },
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
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: { ...LAYER_DEFAULTS.text, text: "Your Bold Statement", fontSize: 52, position: "middle", includeSubtitle: false },
    },
  ])
);

// ==========================================
// Industry Presets — Fitness
// ==========================================

registry.registerPreset(
  makePreset("fitness-energy", "Fitness Energy", "Energetic gradient with bold workout text", "fitness", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#FF6B35", gradientTo: "#F7931E" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Train Smarter",
        fontSize: 44,
        fontWeight: "900",
        position: "top",
        includeSubtitle: true,
        subtitleText: "Personalized workouts for every level",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

registry.registerPreset(
  makePreset("fitness-dark", "Fitness Dark", "Premium dark fitness theme", "fitness", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#1a1a2e", gradientTo: "#0f3460" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Your Fitness Journey\nStarts Here",
        fontSize: 36,
        fontWeight: "bold",
        position: "top",
        includeSubtitle: true,
        subtitleText: "Track progress, build habits, get results",
        subtitleColor: "#ffffffaa",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Finance
// ==========================================

registry.registerPreset(
  makePreset("finance-trust", "Finance Trust", "Professional blue gradient for financial apps", "finance", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#1e3a5f", gradientTo: "#0d2137" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Smart Banking",
        fontSize: 44,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Manage your money with confidence",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.58, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

registry.registerPreset(
  makePreset("finance-green", "Finance Growth", "Growth-themed green gradient", "finance", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#11998e", gradientTo: "#38ef7d" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Grow Your Wealth",
        fontSize: 42,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Investing made simple",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Social
// ==========================================

registry.registerPreset(
  makePreset("social-vibrant", "Social Vibrant", "Colorful social media app theme", "social", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#833ab4", gradientTo: "#fd1d1d" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Connect with Friends",
        fontSize: 40,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Share moments that matter",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Food
// ==========================================

registry.registerPreset(
  makePreset("food-fresh", "Food Fresh", "Warm appetizing gradient for food apps", "food", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#f5af19", gradientTo: "#f12711" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Order Delicious Food",
        fontSize: 40,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Delivered to your door in minutes",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Productivity
// ==========================================

registry.registerPreset(
  makePreset("productivity-clean", "Productivity Clean", "Clean minimalist theme for productivity apps", "productivity", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "solid", solidColor: "#f0f4f8" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Stay Organized",
        fontSize: 44,
        color: "#1a1a1a",
        position: "top",
        includeSubtitle: true,
        subtitleText: "Manage tasks, notes, and projects",
        subtitleColor: "#666666",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom", frameColor: "#2a2a2a" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Games
// ==========================================

registry.registerPreset(
  makePreset("games-neon", "Games Neon", "Neon glow theme for gaming apps", "games", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#0f0f23", gradientTo: "#1a0533" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Level Up Your Game",
        fontSize: 42,
        fontWeight: "900",
        position: "top",
        includeSubtitle: true,
        subtitleText: "Challenge players worldwide",
        subtitleColor: "#a855f7",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);

// ==========================================
// Industry Presets — Education
// ==========================================

registry.registerPreset(
  makePreset("education-bright", "Education Bright", "Friendly bright theme for learning apps", "education", [
    {
      type: "background",
      name: "Background",
      visible: true,
      locked: false,
      order: 0,
      config: { ...LAYER_DEFAULTS.background, style: "gradient", gradientFrom: "#4facfe", gradientTo: "#00f2fe" },
    },
    {
      type: "text",
      name: "Title & Subtitle",
      visible: true,
      locked: false,
      order: 1,
      config: {
        ...LAYER_DEFAULTS.text,
        text: "Learn Anything",
        fontSize: 44,
        position: "top",
        includeSubtitle: true,
        subtitleText: "Interactive lessons for every skill",
      },
    },
    {
      type: "device",
      name: "Device",
      visible: true,
      locked: false,
      order: 2,
      config: { ...LAYER_DEFAULTS.device, scale: 0.55, verticalPosition: "bottom" },
    },
    {
      type: "image",
      name: "Image",
      visible: true,
      locked: false,
      order: 3,
      config: LAYER_DEFAULTS.image,
    },
  ])
);
