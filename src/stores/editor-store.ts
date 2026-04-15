import { create } from "zustand";
import { temporal } from "zundo";
import type { Canvas as FabricCanvas } from "fabric";
import type {
  LayerType,
  AnyLayer,
  LayerConfigMap,
  SlideState,
} from "@/lib/editor/types";
import { LAYER_DEFAULTS } from "@/lib/editor/types";
import { registry } from "@/lib/editor/registry";
import { setCanvasLoading } from "@/hooks/use-canvas";

// Ensure all layer types and renderers are registered
import "@/lib/editor/layers";
import "@/lib/editor/renderers";

// ==========================================
// Selected object props (for legacy Fabric.js selection)
// ==========================================

export interface SelectedObjectProps {
  id: string;
  type: string;
  left: number;
  top: number;
  width: number;
  height: number;
  scaleX: number;
  scaleY: number;
  angle: number;
  fill: string;
  opacity: number;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  fontStyle?: string;
  textAlign?: string;
  underline?: boolean;
  lineHeight?: number;
}

// ==========================================
// Editor State
// ==========================================

interface EditorState {
  // Canvas reference (not tracked by undo/redo)
  canvas: FabricCanvas | null;
  setCanvas: (canvas: FabricCanvas | null) => void;

  // Project metadata (not tracked)
  projectId: string | null;
  projectName: string;
  platform: "ios" | "android" | "both";
  setProjectMeta: (meta: {
    projectId: string;
    projectName: string;
    platform: "ios" | "android" | "both";
  }) => void;

  // ==========================================
  // Slides with structured layers (tracked by undo/redo)
  // ==========================================
  slides: SlideState[];
  activeSlideIndex: number;
  setActiveSlide: (index: number) => void;
  addSlide: () => void;
  removeSlide: (index: number) => void;
  updateSlideJSON: (index: number, json: Record<string, unknown>) => void;
  setSlides: (slides: SlideState[]) => void;

  // ==========================================
  // Layer operations
  // ==========================================
  activeLayerId: string | null;
  setActiveLayer: (layerId: string | null) => void;

  addLayer: (type: LayerType, configOverrides?: Partial<LayerConfigMap[LayerType]>) => string;
  removeLayer: (layerId: string) => void;
  duplicateLayer: (layerId: string) => string | null;
  updateLayerConfig: <T extends LayerType>(
    layerId: string,
    changes: Partial<LayerConfigMap[T]>
  ) => void;
  reorderLayer: (layerId: string, newOrder: number) => void;
  moveLayerUp: (layerId: string) => void;
  moveLayerDown: (layerId: string) => void;
  toggleLayerVisibility: (layerId: string) => void;
  toggleLayerLock: (layerId: string) => void;
  getActiveSlide: () => SlideState | undefined;
  getLayer: (layerId: string) => AnyLayer | undefined;

  // Layout presets
  activePresetId: string | null;
  applyPreset: (presetId: string) => Promise<void>;

  // ==========================================
  // Legacy selection (kept for Fabric.js interaction)
  // ==========================================
  selectedObjectIds: string[];
  selectedObjectProps: SelectedObjectProps | null;
  setSelection: (ids: string[], props: SelectedObjectProps | null) => void;
  clearSelection: () => void;

  // Zoom (not tracked)
  zoomLevel: number;
  setZoomLevel: (level: number) => void;

  // Save state (not tracked)
  isDirty: boolean;
  isSaving: boolean;
  lastSavedAt: Date | null;
  markDirty: () => void;
  markSaved: () => void;
  markSaving: () => void;
}

function generateId(): string {
  return crypto.randomUUID();
}

function createEmptySlide(): SlideState {
  return {
    id: generateId(),
    layers: [],
    canvasJSON: {},
  };
}

// Expose store on window for debugging (dev only)
if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).__editorStore = null;
}

export const useEditorStore = create<EditorState>()(
  temporal(
    (set, get) => ({
      // Canvas
      canvas: null,
      setCanvas: (canvas) => set({ canvas }),

      // Project metadata
      projectId: null,
      projectName: "Untitled Project",
      platform: "ios",
      setProjectMeta: (meta) => set(meta),

      // Slides
      slides: [createEmptySlide()],
      activeSlideIndex: 0,
      setActiveSlide: (index) => set({ activeSlideIndex: index }),
      addSlide: () =>
        set((state) => ({
          slides: [...state.slides, createEmptySlide()],
          activeSlideIndex: state.slides.length,
        })),
      removeSlide: (index) =>
        set((state) => {
          if (state.slides.length <= 1) return state;
          const newSlides = state.slides.filter((_, i) => i !== index);
          return {
            slides: newSlides,
            activeSlideIndex: Math.min(state.activeSlideIndex, newSlides.length - 1),
          };
        }),
      updateSlideJSON: (index, json) =>
        set((state) => {
          const newSlides = [...state.slides];
          newSlides[index] = { ...newSlides[index], canvasJSON: json };
          return { slides: newSlides, isDirty: true };
        }),
      setSlides: (slides) => set({ slides }),

      // ==========================================
      // Layer operations
      // ==========================================

      activeLayerId: null,
      setActiveLayer: (layerId) => set({ activeLayerId: layerId }),

      getActiveSlide: () => {
        const state = get();
        return state.slides[state.activeSlideIndex];
      },

      getLayer: (layerId) => {
        const slide = get().getActiveSlide();
        return slide?.layers.find((l) => l.id === layerId);
      },

      addLayer: (type, configOverrides) => {
        const id = generateId();
        const panelReg = registry.getPanel(type);
        const defaultConfig = LAYER_DEFAULTS[type];
        const config = { ...defaultConfig, ...configOverrides };

        // Auto-name for types that allow multiples (e.g., "Image", "Image 2")
        let name = panelReg?.defaultName || type;
        const slide = get().getActiveSlide();
        if (slide) {
          const existingCount = slide.layers.filter((l) => l.type === type).length;
          if (existingCount > 0) {
            name = `${name} ${existingCount + 1}`;
          }
        }

        const newLayer: AnyLayer = {
          id,
          type,
          name,
          visible: true,
          locked: false,
          order: slide?.layers.length || 0,
          config,
        } as AnyLayer;

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          slide.layers = [...slide.layers, newLayer];
          newSlides[slideIdx] = slide;
          return { slides: newSlides, activeLayerId: id, isDirty: true };
        });

        // Trigger renderer
        const renderer = registry.getRenderer(type);
        const canvas = get().canvas;
        if (renderer && canvas) {
          renderer.create(canvas, newLayer as never);
          canvas.requestRenderAll();
        }

        return id;
      },

      removeLayer: (layerId) => {
        const layer = get().getLayer(layerId);
        if (!layer) return;

        // Remove from canvas
        const renderer = registry.getRenderer(layer.type);
        const canvas = get().canvas;
        if (renderer && canvas) {
          renderer.remove(canvas, layerId);
          canvas.requestRenderAll();
        }

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          slide.layers = slide.layers.filter((l) => l.id !== layerId);
          newSlides[slideIdx] = slide;
          return {
            slides: newSlides,
            activeLayerId:
              state.activeLayerId === layerId ? null : state.activeLayerId,
            isDirty: true,
          };
        });
      },

      duplicateLayer: (layerId) => {
        const layer = get().getLayer(layerId);
        if (!layer) return null;

        const id = generateId();
        const slide = get().getActiveSlide();
        const currentIndex = slide?.layers.findIndex((l) => l.id === layerId) ?? -1;

        const newLayer: AnyLayer = {
          ...structuredClone(layer),
          id,
          name: `${layer.name} copy`,
          order: (layer.order ?? 0) + 1,
        } as AnyLayer;

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slideData = { ...newSlides[slideIdx] };
          const layers = [...slideData.layers];

          // Insert after the source layer
          layers.splice(currentIndex + 1, 0, newLayer);

          // Re-number orders
          slideData.layers = layers.map((l, i) => ({ ...l, order: i }));
          newSlides[slideIdx] = slideData;
          return { slides: newSlides, activeLayerId: id, isDirty: true };
        });

        // Trigger renderer
        const renderer = registry.getRenderer(layer.type);
        const canvas = get().canvas;
        if (renderer && canvas) {
          renderer.create(canvas, newLayer as never);
          canvas.requestRenderAll();
        }

        return id;
      },

      updateLayerConfig: (layerId, changes) => {
        const layer = get().getLayer(layerId);
        if (!layer) return;

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          slide.layers = slide.layers.map((l) =>
            l.id === layerId
              ? ({ ...l, config: { ...l.config, ...changes } } as AnyLayer)
              : l
          );
          newSlides[slideIdx] = slide;
          return { slides: newSlides, isDirty: true };
        });

        // Trigger renderer update
        const renderer = registry.getRenderer(layer.type);
        const canvas = get().canvas;
        const updatedLayer = get().getLayer(layerId);
        if (renderer && canvas && updatedLayer) {
          renderer.update(canvas, updatedLayer as never, changes as never);

          // If device config changed, re-render all image layers (their clip bounds depend on device)
          if (layer.type === "device") {
            const slide = get().slides[get().activeSlideIndex];
            const imageLayers = slide?.layers.filter(
              (l) => l.type === "image" && l.visible
            ) || [];
            const imgRenderer = registry.getRenderer("image");
            if (imgRenderer) {
              for (const imgLayer of imageLayers) {
                imgRenderer.remove(canvas, imgLayer.id);
                imgRenderer.create(canvas, imgLayer as never);
              }
            }
          }

          canvas.requestRenderAll();
        }
      },

      reorderLayer: (layerId, newOrder) => {
        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          const layers = [...slide.layers];

          const currentIdx = layers.findIndex((l) => l.id === layerId);
          if (currentIdx === -1) return state;

          const [removed] = layers.splice(currentIdx, 1);
          layers.splice(newOrder, 0, removed);

          // Update order values
          slide.layers = layers.map((l, i) => ({ ...l, order: i }));
          newSlides[slideIdx] = slide;
          return { slides: newSlides, isDirty: true };
        });
      },

      moveLayerUp: (layerId) => {
        const slide = get().getActiveSlide();
        if (!slide) return;
        const currentIdx = slide.layers.findIndex((l) => l.id === layerId);
        if (currentIdx <= 0) return;
        get().reorderLayer(layerId, currentIdx - 1);
      },

      moveLayerDown: (layerId) => {
        const slide = get().getActiveSlide();
        if (!slide) return;
        const currentIdx = slide.layers.findIndex((l) => l.id === layerId);
        if (currentIdx === -1 || currentIdx >= slide.layers.length - 1) return;
        get().reorderLayer(layerId, currentIdx + 1);
      },

      toggleLayerVisibility: (layerId) => {
        const layer = get().getLayer(layerId);
        if (!layer) return;

        const newVisible = !layer.visible;

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          slide.layers = slide.layers.map((l) =>
            l.id === layerId ? { ...l, visible: newVisible } : l
          );
          newSlides[slideIdx] = slide;
          return { slides: newSlides, isDirty: true };
        });

        // Toggle Fabric.js object visibility on canvas
        const canvas = get().canvas;
        if (canvas) {
          const objects = canvas.getObjects().filter(
            (obj) =>
              (obj as unknown as Record<string, string>).__layer_id__ === layerId
          );
          for (const obj of objects) {
            obj.visible = newVisible;
          }
          canvas.requestRenderAll();
        }
      },

      toggleLayerLock: (layerId) => {
        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          const slide = { ...newSlides[slideIdx] };
          slide.layers = slide.layers.map((l) =>
            l.id === layerId ? { ...l, locked: !l.locked } : l
          );
          newSlides[slideIdx] = slide;
          return { slides: newSlides, isDirty: true };
        });
      },

      // ==========================================
      // Layout presets
      // ==========================================

      activePresetId: null,

      applyPreset: async (presetId) => {
        const preset = registry.getPreset(presetId);
        if (!preset) return;

        const canvas = get().canvas;
        if (canvas) {
          // Clear canvas
          canvas.clear();
          canvas.backgroundColor = "#ffffff";
        }

        // Create layers from preset definition
        const newLayers: AnyLayer[] = preset.layers.map((layerDef, i) => ({
          ...layerDef,
          id: generateId(),
          order: i,
        })) as AnyLayer[];

        set((state) => {
          const newSlides = [...state.slides];
          const slideIdx = state.activeSlideIndex;
          newSlides[slideIdx] = {
            ...newSlides[slideIdx],
            layers: newLayers,
            canvasJSON: {},
          };
          return { slides: newSlides, activePresetId: presetId, isDirty: true };
        });

        // Render layers in visual z-order: background (bottom) → image → device → text (top)
        // Suppress snapshot callbacks during bulk rendering
        if (canvas) {
          setCanvasLoading(true);
          const renderOrder: LayerType[] = ["background", "image", "device", "text"];
          const sortedLayers = [...newLayers].sort(
            (a, b) => renderOrder.indexOf(a.type) - renderOrder.indexOf(b.type)
          );
          for (const layer of sortedLayers) {
            const renderer = registry.getRenderer(layer.type);
            if (renderer) {
              await renderer.create(canvas, layer as never);
            }
          }
          canvas.requestRenderAll();
          setCanvasLoading(false);
        }
      },

      // ==========================================
      // Legacy selection
      // ==========================================
      selectedObjectIds: [],
      selectedObjectProps: null,
      setSelection: (ids, props) =>
        set({ selectedObjectIds: ids, selectedObjectProps: props }),
      clearSelection: () =>
        set({ selectedObjectIds: [], selectedObjectProps: null }),

      // Zoom
      zoomLevel: 100,
      setZoomLevel: (level) => set({ zoomLevel: level }),

      // Save state
      isDirty: false,
      isSaving: false,
      lastSavedAt: null,
      markDirty: () => set({ isDirty: true }),
      markSaved: () =>
        set({ isDirty: false, isSaving: false, lastSavedAt: new Date() }),
      markSaving: () => set({ isSaving: true }),
    }),
    {
      partialize: (state) => ({
        slides: state.slides,
        activeSlideIndex: state.activeSlideIndex,
      }),
      limit: 50,
    }
  )
);

// Expose store reference for dev tools
if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).__editorStore = useEditorStore;
}
