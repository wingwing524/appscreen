"use client";

import { useState } from "react";
import {
  STOCK_IMAGES,
  STOCK_IMAGE_CATEGORIES,
  type StockImage,
} from "@/lib/constants/stock-images";
import { useEditorStore } from "@/stores/editor-store";

type CategoryId = (typeof STOCK_IMAGE_CATEGORIES)[number]["id"];

export function ImagesSubPanel() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("icons");
  const { addLayer } = useEditorStore();

  const filtered = STOCK_IMAGES.filter(
    (img) => img.category === activeCategory
  );

  function handleClick(img: StockImage) {
    addLayer("image", { imageUrl: img.thumbnailUrl, clipToDevice: false });
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-1">
        {STOCK_IMAGE_CATEGORIES.map((cat) => (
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

      {/* Image thumbnail grid */}
      <div className="grid grid-cols-3 gap-2">
        {filtered.map((img) => (
          <button
            key={img.id}
            onClick={() => handleClick(img)}
            className="group overflow-hidden rounded-lg border border-white/10 transition-colors hover:border-white/20"
          >
            <img
              src={img.thumbnailUrl}
              alt={img.name}
              className="aspect-square w-full object-cover"
              draggable={false}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
