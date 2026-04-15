"use client";

import { useState } from "react";
import {
  ELEMENT_DEFINITIONS,
  ELEMENT_CATEGORIES,
  svgToDataUrl,
} from "@/lib/constants/elements";
import { useEditorStore } from "@/stores/editor-store";

type CategoryId = (typeof ELEMENT_CATEGORIES)[number]["id"];

export function ShapesSubPanel() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("shapes");
  const { addLayer } = useEditorStore();

  const filtered = ELEMENT_DEFINITIONS.filter(
    (el) => el.category === activeCategory
  );

  function handleClick(svg: string) {
    const imageUrl = svgToDataUrl(svg);
    addLayer("image", { imageUrl, clipToDevice: false });
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-1">
        {ELEMENT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
              activeCategory === cat.id
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-gray-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* SVG element grid */}
      <div className="grid grid-cols-4 gap-2">
        {filtered.map((el) => (
          <button
            key={el.id}
            onClick={() => handleClick(el.svg)}
            title={el.name}
            className="flex aspect-square items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 transition-colors hover:bg-white/10"
            dangerouslySetInnerHTML={{ __html: el.svg }}
          />
        ))}
      </div>
    </div>
  );
}
