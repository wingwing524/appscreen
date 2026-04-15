"use client";

import { useMemo } from "react";
import type { TextConfig, BackgroundConfig } from "@/lib/editor/types";
import { useEditorStore } from "@/stores/editor-store";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

interface ASOScoreProps {
  textConfig: TextConfig;
}

interface ASOCheck {
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

/**
 * Calculate relative luminance of a hex color (WCAG 2.0 formula)
 */
function luminance(hex: string): number {
  let clean = hex.replace("#", "");
  // Handle 8-char hex (with alpha) by stripping last 2
  if (clean.length === 8) clean = clean.slice(0, 6);
  // Handle 3-char shorthand
  if (clean.length === 3) clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Calculate WCAG contrast ratio between two colors
 */
function contrastRatio(color1: string, color2: string): number {
  const l1 = luminance(color1);
  const l2 = luminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function ASOScore({ textConfig }: ASOScoreProps) {
  const slides = useEditorStore((s) => s.slides);
  const activeSlideIndex = useEditorStore((s) => s.activeSlideIndex);

  const checks = useMemo(() => {
    const results: ASOCheck[] = [];
    const slide = slides[activeSlideIndex];
    if (!slide) return results;

    // Find background color for contrast check
    const bgLayer = slide.layers.find((l) => l.type === "background");
    const bgConfig = bgLayer?.config as BackgroundConfig | undefined;
    let bgColor = "#667eea";
    if (bgConfig?.style === "solid") {
      bgColor = bgConfig.solidColor;
    } else if (bgConfig?.style === "gradient") {
      bgColor = bgConfig.gradientFrom;
    }

    // 1. Text contrast ratio (Apple OCR readability)
    const ratio = contrastRatio(textConfig.color, bgColor);
    if (ratio >= 4.5) {
      results.push({
        label: "Text contrast",
        status: "pass",
        detail: `${ratio.toFixed(1)}:1 — excellent OCR readability`,
      });
    } else if (ratio >= 3) {
      results.push({
        label: "Text contrast",
        status: "warn",
        detail: `${ratio.toFixed(1)}:1 — may be hard for Apple OCR to read`,
      });
    } else {
      results.push({
        label: "Text contrast",
        status: "fail",
        detail: `${ratio.toFixed(1)}:1 — too low, Apple OCR may not index this text`,
      });
    }

    // 2. Font size check
    if (textConfig.fontSize >= 32) {
      results.push({
        label: "Font size",
        status: "pass",
        detail: `${textConfig.fontSize}px — large and clear for OCR`,
      });
    } else if (textConfig.fontSize >= 24) {
      results.push({
        label: "Font size",
        status: "warn",
        detail: `${textConfig.fontSize}px — consider increasing for better OCR`,
      });
    } else {
      results.push({
        label: "Font size",
        status: "fail",
        detail: `${textConfig.fontSize}px — too small for reliable OCR indexing`,
      });
    }

    // 3. Text length check (ASO best practice)
    const wordCount = textConfig.text.trim().split(/\s+/).length;
    if (wordCount >= 2 && wordCount <= 8) {
      results.push({
        label: "Caption length",
        status: "pass",
        detail: `${wordCount} words — ideal length for screenshot captions`,
      });
    } else if (wordCount === 1) {
      results.push({
        label: "Caption length",
        status: "warn",
        detail: "Single word — add keywords that describe your feature",
      });
    } else {
      results.push({
        label: "Caption length",
        status: "warn",
        detail: `${wordCount} words — shorter captions perform better in App Store`,
      });
    }

    // 4. Font weight check
    const weight = textConfig.fontWeight;
    if (weight === "bold" || weight === "800" || weight === "900" || weight === "700") {
      results.push({
        label: "Font weight",
        status: "pass",
        detail: "Bold text — clear and impactful for OCR scanning",
      });
    } else {
      results.push({
        label: "Font weight",
        status: "warn",
        detail: "Light text — bold weights are easier for OCR to read",
      });
    }

    return results;
  }, [textConfig, slides, activeSlideIndex]);

  const passCount = checks.filter((c) => c.status === "pass").length;
  const score = checks.length > 0 ? Math.round((passCount / checks.length) * 100) : 0;

  const scoreColor =
    score >= 80 ? "text-green-500" : score >= 50 ? "text-yellow-500" : "text-red-500";

  return (
    <div className="rounded-md border p-3 space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            ASO Score
          </span>
        </div>
        <span className={`text-sm font-bold ${scoreColor}`}>{score}%</span>
      </div>
      <p className="text-[10px] text-muted-foreground">
        Apple reads screenshot text via OCR for search indexing.
      </p>
      <div className="space-y-1">
        {checks.map((check) => (
          <div key={check.label} className="flex items-start gap-1.5">
            {check.status === "pass" ? (
              <CheckCircle className="mt-0.5 h-3 w-3 shrink-0 text-green-500" />
            ) : check.status === "warn" ? (
              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-yellow-500" />
            ) : (
              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-red-500" />
            )}
            <span className="text-[11px] text-muted-foreground leading-tight">
              {check.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
