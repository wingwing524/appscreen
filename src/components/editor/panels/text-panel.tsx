"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GOOGLE_FONTS } from "@/lib/constants/fonts";
import type { AnyLayer, TextConfig } from "@/lib/editor/types";
import { ASOScore } from "../aso-score";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

interface Props {
  layer: AnyLayer;
  onChange: (changes: Partial<TextConfig>) => void;
}

export function TextPanel({ layer, onChange }: Props) {
  const config = layer.config as TextConfig;
  const [showTitleSettings, setShowTitleSettings] = useState(false);
  const [showSubtitleSettings, setShowSubtitleSettings] = useState(false);

  return (
    <div className="space-y-4">
      {/* Include Subtitle + Floating Position row */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <Label className="text-xs">Include Subtitle</Label>
          <select
            value={config.includeSubtitle ? "yes" : "no"}
            onChange={(e) =>
              onChange({ includeSubtitle: e.target.value === "yes" })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Floating position</Label>
          <select
            value={config.position}
            onChange={(e) =>
              onChange({
                position: e.target.value as "top" | "middle" | "bottom",
              })
            }
            className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
          >
            <option value="top">Top</option>
            <option value="middle">Middle</option>
            <option value="bottom">Bottom</option>
          </select>
        </div>
      </div>

      {/* Title Ratio & Padding (when subtitle enabled) */}
      {config.includeSubtitle && (
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label className="text-xs">Title Ratio (title v subtitle)</Label>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={config.titleRatio}
                onChange={(e) =>
                  onChange({ titleRatio: Number(e.target.value) })
                }
                className="h-8"
                min={50}
                max={100}
              />
              <span className="text-xs text-muted-foreground">%</span>
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Title to Subtitle Padding</Label>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={config.titleSubtitlePadding}
                onChange={(e) =>
                  onChange({ titleSubtitlePadding: Number(e.target.value) })
                }
                className="h-8"
                min={0}
                max={60}
              />
              <span className="text-xs text-muted-foreground">%</span>
            </div>
          </div>
        </div>
      )}

      {/* Formatting toolbar */}
      <div className="flex items-center gap-0.5 rounded-md border p-1">
        <button
          onClick={() =>
            onChange({
              fontWeight: config.fontWeight === "bold" ? "normal" : "bold",
            })
          }
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.fontWeight === "bold"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Bold"
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() =>
            onChange({
              fontStyle: config.fontStyle === "italic" ? "normal" : "italic",
            })
          }
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.fontStyle === "italic"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Italic"
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onChange({ underline: !config.underline })}
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.underline
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Underline"
        >
          <Underline className="h-3.5 w-3.5" />
        </button>

        <div className="mx-0.5 h-5 w-px bg-border" />

        {/* Alignment */}
        <button
          onClick={() => onChange({ textAlign: "left" })}
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.textAlign === "left"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Align left"
        >
          <AlignLeft className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onChange({ textAlign: "center" })}
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.textAlign === "center"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Align center"
        >
          <AlignCenter className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onChange({ textAlign: "right" })}
          className={`flex h-7 w-7 items-center justify-center rounded transition-colors ${
            config.textAlign === "right"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted"
          }`}
          title="Align right"
        >
          <AlignRight className="h-3.5 w-3.5" />
        </button>

        <div className="mx-0.5 h-5 w-px bg-border" />

        {/* Color */}
        <div className="flex items-center">
          <span className="mr-1 text-xs font-bold" style={{ color: config.color }}>
            A
          </span>
          <input
            type="color"
            value={config.color}
            onChange={(e) => onChange({ color: e.target.value })}
            className="h-6 w-6 cursor-pointer rounded border-0"
          />
        </div>
      </div>

      {/* Text preview area */}
      <div
        className="rounded-md border bg-black/90 p-4 text-center"
        style={{ minHeight: "80px" }}
      >
        <p
          style={{
            fontFamily: config.fontFamily,
            fontSize: `${Math.min(config.fontSize, 18)}px`,
            fontWeight: config.fontWeight,
            fontStyle: config.fontStyle,
            textDecoration: config.underline ? "underline" : "none",
            color: config.color,
            textAlign: config.textAlign,
            lineHeight: 1.3,
          }}
        >
          {config.text || "Your text here"}
        </p>
        {config.includeSubtitle && config.subtitleText && (
          <p
            style={{
              fontFamily: config.subtitleFontFamily,
              fontSize: `${Math.min(config.subtitleFontSize, 14)}px`,
              fontWeight: config.subtitleFontWeight,
              color: config.subtitleColor,
              textAlign: config.subtitleTextAlign,
              marginTop: `${config.titleSubtitlePadding}px`,
              lineHeight: 1.3,
            }}
          >
            {config.subtitleText}
          </p>
        )}
      </div>

      {/* Title Settings collapsible */}
      <div className="rounded-md border">
        <button
          onClick={() => setShowTitleSettings(!showTitleSettings)}
          className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium hover:bg-muted/50"
        >
          <span>Title Settings</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              showTitleSettings ? "rotate-180" : ""
            }`}
          />
        </button>
        {showTitleSettings && (
          <div className="space-y-3 border-t px-3 py-3">
            <div className="space-y-1">
              <Label className="text-xs">Title Text</Label>
              <Textarea
                value={config.text}
                onChange={(e) => onChange({ text: e.target.value })}
                className="min-h-[50px] resize-none text-sm"
                rows={2}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Font Family</Label>
              <select
                value={config.fontFamily}
                onChange={(e) => onChange({ fontFamily: e.target.value })}
                className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
              >
                <optgroup label="Sans Serif">
                  {GOOGLE_FONTS.filter((f) => f.category === "sans-serif").map(
                    (f) => (
                      <option key={f.value} value={f.value}>
                        {f.name}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Serif">
                  {GOOGLE_FONTS.filter((f) => f.category === "serif").map(
                    (f) => (
                      <option key={f.value} value={f.value}>
                        {f.name}
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Monospace">
                  {GOOGLE_FONTS.filter((f) => f.category === "monospace").map(
                    (f) => (
                      <option key={f.value} value={f.value}>
                        {f.name}
                      </option>
                    )
                  )}
                </optgroup>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Match text size</Label>
                <select
                  className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
                  defaultValue="manual"
                >
                  <option value="manual">No - Manual control</option>
                  <option value="auto">Yes - Auto fit</option>
                </select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Max text size</Label>
                <div className="flex items-center gap-1">
                  <Input
                    type="number"
                    value={config.fontSize}
                    onChange={(e) =>
                      onChange({ fontSize: Number(e.target.value) })
                    }
                    className="h-8"
                    min={12}
                    max={120}
                  />
                  <span className="text-xs text-muted-foreground">pt</span>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Weight</Label>
              <select
                value={config.fontWeight}
                onChange={(e) => onChange({ fontWeight: e.target.value })}
                className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
              >
                <option value="300">Light</option>
                <option value="normal">Normal</option>
                <option value="500">Medium</option>
                <option value="600">Semibold</option>
                <option value="bold">Bold</option>
                <option value="800">Extra Bold</option>
                <option value="900">Black</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Subtitle Settings collapsible (only when enabled) */}
      {config.includeSubtitle && (
        <div className="rounded-md border">
          <button
            onClick={() => setShowSubtitleSettings(!showSubtitleSettings)}
            className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium hover:bg-muted/50"
          >
            <span>Subtitle Settings</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                showSubtitleSettings ? "rotate-180" : ""
              }`}
            />
          </button>
          {showSubtitleSettings && (
            <div className="space-y-3 border-t px-3 py-3">
              <div className="space-y-1">
                <Label className="text-xs">Subtitle Text</Label>
                <Textarea
                  value={config.subtitleText}
                  onChange={(e) =>
                    onChange({ subtitleText: e.target.value })
                  }
                  className="min-h-[50px] resize-none text-sm"
                  rows={2}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Font</Label>
                <select
                  value={config.subtitleFontFamily}
                  onChange={(e) =>
                    onChange({ subtitleFontFamily: e.target.value })
                  }
                  className="flex h-8 w-full rounded-md border border-input bg-background px-2 text-sm"
                >
                  {GOOGLE_FONTS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label className="text-xs">Size</Label>
                  <Input
                    type="number"
                    value={config.subtitleFontSize}
                    onChange={(e) =>
                      onChange({
                        subtitleFontSize: Number(e.target.value),
                      })
                    }
                    className="h-8"
                    min={10}
                    max={60}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Color</Label>
                  <div className="flex items-center gap-1">
                    <input
                      type="color"
                      value={config.subtitleColor.replace(/[a-f0-9]{2}$/i, "")}
                      onChange={(e) =>
                        onChange({ subtitleColor: e.target.value })
                      }
                      className="h-8 w-8 cursor-pointer rounded border"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Alignment</Label>
                <div className="flex gap-1">
                  {(["left", "center", "right"] as const).map((align) => (
                    <button
                      key={align}
                      onClick={() =>
                        onChange({ subtitleTextAlign: align })
                      }
                      className={`flex-1 rounded-md border px-2 py-1 text-xs capitalize transition-colors ${
                        config.subtitleTextAlign === align
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ASO Score — Apple OCR readability analysis */}
      <ASOScore textConfig={config} />
    </div>
  );
}
