import type {
  LayerType,
  LayerRenderer,
  LayerPanelRegistration,
  LayoutPreset,
} from "./types";

class EditorRegistry {
  private renderers = new Map<LayerType, LayerRenderer>();
  private panels = new Map<LayerType, LayerPanelRegistration>();
  private presets = new Map<string, LayoutPreset>();

  // ==========================================
  // Renderer Registration
  // ==========================================

  registerRenderer<T extends LayerType>(renderer: LayerRenderer<T>): void {
    this.renderers.set(renderer.type, renderer as LayerRenderer);
  }

  getRenderer<T extends LayerType>(type: T): LayerRenderer<T> | undefined {
    return this.renderers.get(type) as LayerRenderer<T> | undefined;
  }

  getAllRenderers(): LayerRenderer[] {
    return Array.from(this.renderers.values());
  }

  // ==========================================
  // Panel Registration
  // ==========================================

  registerPanel<T extends LayerType>(panel: LayerPanelRegistration<T>): void {
    this.panels.set(panel.type, panel as LayerPanelRegistration);
  }

  getPanel<T extends LayerType>(
    type: T
  ): LayerPanelRegistration<T> | undefined {
    return this.panels.get(type) as LayerPanelRegistration<T> | undefined;
  }

  getAllPanels(): LayerPanelRegistration[] {
    return Array.from(this.panels.values());
  }

  // ==========================================
  // Preset Registration
  // ==========================================

  registerPreset(preset: LayoutPreset): void {
    this.presets.set(preset.id, preset);
  }

  getPreset(id: string): LayoutPreset | undefined {
    return this.presets.get(id);
  }

  getAllPresets(): LayoutPreset[] {
    return Array.from(this.presets.values());
  }

  getPresetsByCategory(
    category: LayoutPreset["category"]
  ): LayoutPreset[] {
    return this.getAllPresets().filter((p) => p.category === category);
  }
}

// Singleton registry
export const registry = new EditorRegistry();
