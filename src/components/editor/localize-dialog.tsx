"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Languages, Check, Loader2 } from "lucide-react";
import { useEditorStore } from "@/stores/editor-store";
import type { AnyLayer, TextConfig, SlideState } from "@/lib/editor/types";
import { toast } from "sonner";

const LANGUAGES = [
  { code: "Spanish", label: "Spanish (Español)" },
  { code: "French", label: "French (Français)" },
  { code: "German", label: "German (Deutsch)" },
  { code: "Japanese", label: "Japanese (日本語)" },
  { code: "Korean", label: "Korean (한국어)" },
  { code: "Chinese (Simplified)", label: "Chinese Simplified (简体中文)" },
  { code: "Chinese (Traditional)", label: "Chinese Traditional (繁體中文)" },
  { code: "Portuguese", label: "Portuguese (Português)" },
  { code: "Italian", label: "Italian (Italiano)" },
  { code: "Dutch", label: "Dutch (Nederlands)" },
  { code: "Russian", label: "Russian (Русский)" },
  { code: "Arabic", label: "Arabic (العربية)" },
  { code: "Hindi", label: "Hindi (हिन्दी)" },
  { code: "Thai", label: "Thai (ไทย)" },
  { code: "Turkish", label: "Turkish (Türkçe)" },
  { code: "Vietnamese", label: "Vietnamese (Tiếng Việt)" },
  { code: "Indonesian", label: "Indonesian (Bahasa)" },
  { code: "Polish", label: "Polish (Polski)" },
  { code: "Swedish", label: "Swedish (Svenska)" },
  { code: "Norwegian", label: "Norwegian (Norsk)" },
];

export function LocalizeDialog() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");

  const toggleLanguage = (code: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  const handleLocalize = async () => {
    if (selected.size === 0) return;

    setLoading(true);
    const store = useEditorStore.getState();
    const slides = store.slides;

    // Collect all text from all slides
    const textsPerSlide: { slideIndex: number; texts: string[]; layerIds: string[] }[] = [];

    for (let si = 0; si < slides.length; si++) {
      const slide = slides[si];
      const texts: string[] = [];
      const layerIds: string[] = [];

      for (const layer of slide.layers) {
        if (layer.type === "text") {
          const config = layer.config as TextConfig;
          texts.push(config.text);
          if (config.includeSubtitle && config.subtitleText) {
            texts.push(config.subtitleText);
          }
          layerIds.push(layer.id);
        }
      }

      if (texts.length > 0) {
        textsPerSlide.push({ slideIndex: si, texts, layerIds });
      }
    }

    if (textsPerSlide.length === 0) {
      toast.error("No text layers found to translate");
      setLoading(false);
      return;
    }

    const allTexts = textsPerSlide.flatMap((s) => s.texts);
    const languages = Array.from(selected);
    let successCount = 0;

    for (const lang of languages) {
      setProgress(`Translating to ${lang}...`);

      try {
        const res = await fetch("/api/ai/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            texts: allTexts,
            sourceLanguage: "English",
            targetLanguage: lang,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          if (res.status === 402) {
            toast.error(`Insufficient credits for ${lang}`);
            break;
          }
          toast.error(`Failed to translate to ${lang}: ${data.error}`);
          continue;
        }

        const data = await res.json();
        const translations: string[] = data.translations;

        // Create translated copies of slides
        let textIdx = 0;
        const newSlides: SlideState[] = [];

        for (const slideInfo of textsPerSlide) {
          const originalSlide = slides[slideInfo.slideIndex];
          const translatedLayers: AnyLayer[] = originalSlide.layers.map((layer) => {
            if (layer.type === "text") {
              const config = layer.config as TextConfig;
              const newConfig = { ...config };
              newConfig.text = translations[textIdx] || config.text;
              textIdx++;
              if (config.includeSubtitle && config.subtitleText) {
                newConfig.subtitleText = translations[textIdx] || config.subtitleText;
                textIdx++;
              }
              return { ...layer, id: crypto.randomUUID(), config: newConfig } as AnyLayer;
            }
            return { ...layer, id: crypto.randomUUID() } as AnyLayer;
          });

          newSlides.push({
            id: crypto.randomUUID(),
            layers: translatedLayers,
            canvasJSON: {},
          });
        }

        // Add translated slides to the project
        const currentSlides = useEditorStore.getState().slides;
        useEditorStore.getState().setSlides([...currentSlides, ...newSlides]);
        successCount++;
      } catch {
        toast.error(`Failed to translate to ${lang}`);
      }
    }

    if (successCount > 0) {
      toast.success(
        `Created ${successCount} language${successCount > 1 ? "s" : ""} with translated slides`
      );
      useEditorStore.getState().markDirty();
    }

    setLoading(false);
    setProgress("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" size="sm">
            <Languages className="mr-1.5 h-3.5 w-3.5" />
            Localize
          </Button>
        }
      />
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Localize Screenshots</DialogTitle>
          <DialogDescription>
            Translate all text across your slides into multiple languages.
            Each language creates new slides with translated text.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Select languages ({selected.size} selected)
          </Label>
          <div className="grid grid-cols-2 gap-1.5 max-h-[300px] overflow-y-auto pr-1">
            {LANGUAGES.map((lang) => {
              const isSelected = selected.has(lang.code);
              return (
                <button
                  key={lang.code}
                  onClick={() => toggleLanguage(lang.code)}
                  className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 text-primary shrink-0" />}
                  <span className="truncate">{lang.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {progress && (
          <div className="flex items-center gap-2 rounded-md bg-muted p-2">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span className="text-xs text-muted-foreground">{progress}</span>
          </div>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleLocalize}
            disabled={selected.size === 0 || loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                Translating...
              </>
            ) : (
              `Translate to ${selected.size} language${selected.size !== 1 ? "s" : ""}`
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
