export interface ElementDefinition {
  id: string;
  name: string;
  category: "shapes" | "arrows" | "decor" | "stars" | "blobs";
  svg: string;
}

export const ELEMENT_CATEGORIES = [
  { id: "shapes", label: "Shapes" },
  { id: "arrows", label: "Arrows" },
  { id: "decor", label: "Decor" },
  { id: "stars", label: "Stars" },
  { id: "blobs", label: "Blobs" },
] as const;

export const ELEMENT_DEFINITIONS: ElementDefinition[] = [
  // ── Shapes ──────────────────────────────────────────────
  {
    id: "shape-circle",
    name: "Circle",
    category: "shapes",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="white"/></svg>',
  },
  {
    id: "shape-square",
    name: "Square",
    category: "shapes",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" fill="white"/></svg>',
  },
  {
    id: "shape-rounded-rect",
    name: "Rounded Rectangle",
    category: "shapes",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="6" y="12" width="52" height="40" rx="10" ry="10" fill="white"/></svg>',
  },
  {
    id: "shape-triangle",
    name: "Triangle",
    category: "shapes",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,4 60,58 4,58" fill="white"/></svg>',
  },
  {
    id: "shape-hexagon",
    name: "Hexagon",
    category: "shapes",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,2 58,16 58,48 32,62 6,48 6,16" fill="white"/></svg>',
  },

  // ── Arrows ──────────────────────────────────────────────
  {
    id: "arrow-straight",
    name: "Straight Arrow",
    category: "arrows",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><line x1="8" y1="32" x2="48" y2="32" stroke="white" stroke-width="4" stroke-linecap="round"/><polygon points="48,22 60,32 48,42" fill="white"/></svg>',
  },
  {
    id: "arrow-curved",
    name: "Curved Arrow",
    category: "arrows",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M10,48 Q10,12 44,12" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/><polygon points="44,4 56,12 44,20" fill="white"/></svg>',
  },
  {
    id: "arrow-thick",
    name: "Thick Arrow",
    category: "arrows",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="4,24 36,24 36,12 60,32 36,52 36,40 4,40" fill="white"/></svg>',
  },
  {
    id: "arrow-bent",
    name: "Bent Arrow",
    category: "arrows",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M12,52 L12,24 L44,24" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="44,16 56,24 44,32" fill="white"/></svg>',
  },
  {
    id: "arrow-double",
    name: "Double Arrow",
    category: "arrows",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="16,22 4,32 16,42" fill="white"/><polygon points="48,22 60,32 48,42" fill="white"/><line x1="16" y1="32" x2="48" y2="32" stroke="white" stroke-width="4" stroke-linecap="round"/></svg>',
  },

  // ── Decor ───────────────────────────────────────────────
  {
    id: "decor-speech-bubble",
    name: "Speech Bubble",
    category: "decor",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8,8 h48 a4,4 0 0 1 4,4 v28 a4,4 0 0 1 -4,4 h-28 l-10,14 v-14 h-10 a4,4 0 0 1 -4,-4 v-28 a4,4 0 0 1 4,-4 z" fill="white"/></svg>',
  },
  {
    id: "decor-quote-marks",
    name: "Quote Marks",
    category: "decor",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M8,18 Q8,8 18,8 h4 Q28,8 28,18 v4 Q28,34 14,38 L12,34 Q20,32 20,26 h-4 Q8,26 8,22 z" fill="white"/><path d="M36,18 Q36,8 46,8 h4 Q56,8 56,18 v4 Q56,34 42,38 L40,34 Q48,32 48,26 h-4 Q36,26 36,22 z" fill="white"/></svg>',
  },
  {
    id: "decor-heart",
    name: "Heart",
    category: "decor",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32,56 C24,48 4,36 4,20 A14,14 0 0 1 32,12 A14,14 0 0 1 60,20 C60,36 40,48 32,56 Z" fill="white"/></svg>',
  },
  {
    id: "decor-lightning",
    name: "Lightning Bolt",
    category: "decor",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="38,2 14,34 28,34 22,62 50,28 34,28" fill="white"/></svg>',
  },
  {
    id: "decor-checkmark",
    name: "Checkmark",
    category: "decor",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="10,34 26,50 54,14" fill="none" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },

  // ── Stars ───────────────────────────────────────────────
  {
    id: "star-5-point",
    name: "5-Point Star",
    category: "stars",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,4 39,24 60,24 43,37 50,58 32,46 14,58 21,37 4,24 25,24" fill="white"/></svg>',
  },
  {
    id: "star-4-point",
    name: "4-Point Star",
    category: "stars",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,2 38,26 62,32 38,38 32,62 26,38 2,32 26,26" fill="white"/></svg>',
  },
  {
    id: "star-outlined",
    name: "Outlined Star",
    category: "stars",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,6 38,24 58,24 42,36 48,56 32,44 16,56 22,36 6,24 26,24" fill="none" stroke="white" stroke-width="3" stroke-linejoin="round"/></svg>',
  },
  {
    id: "star-burst",
    name: "Burst",
    category: "stars",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,2 36,20 50,6 40,22 60,16 42,28 62,32 42,36 60,48 40,42 50,58 36,44 32,62 28,44 14,58 24,42 4,48 22,36 2,32 22,28 4,16 24,22 14,6 28,20" fill="white"/></svg>',
  },
  {
    id: "star-sparkle",
    name: "Sparkle",
    category: "stars",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32,4 C34,24 40,30 60,32 C40,34 34,40 32,60 C30,40 24,34 4,32 C24,30 30,24 32,4 Z" fill="white"/></svg>',
  },

  // ── Blobs ───────────────────────────────────────────────
  {
    id: "blob-1",
    name: "Blob 1",
    category: "blobs",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M40,6 C56,10 62,24 58,40 C54,54 40,62 26,58 C10,54 4,40 8,24 C12,10 26,2 40,6 Z" fill="white"/></svg>',
  },
  {
    id: "blob-2",
    name: "Blob 2",
    category: "blobs",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32,4 C48,4 58,12 60,26 C62,40 52,52 42,58 C30,64 14,58 8,44 C2,30 12,4 32,4 Z" fill="white"/></svg>',
  },
  {
    id: "blob-3",
    name: "Blob 3",
    category: "blobs",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M28,4 C42,2 56,12 58,28 C60,42 54,52 44,58 C32,64 18,60 10,48 C2,36 14,6 28,4 Z" fill="white"/></svg>',
  },
  {
    id: "blob-4",
    name: "Blob 4",
    category: "blobs",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M36,4 C50,8 60,18 58,34 C56,48 46,60 32,60 C16,60 4,48 6,32 C8,16 22,0 36,4 Z" fill="white"/></svg>',
  },
  {
    id: "blob-5",
    name: "Blob 5",
    category: "blobs",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M30,6 C44,2 60,14 60,30 C60,46 50,58 36,60 C20,62 6,52 4,36 C2,20 16,10 30,6 Z" fill="white"/></svg>',
  },
];

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
