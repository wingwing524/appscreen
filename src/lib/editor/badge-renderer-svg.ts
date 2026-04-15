/**
 * Badge/Pill SVG Generator
 *
 * Renders a list of feature names as pill/badge shapes into an SVG,
 * then converts to PNG data URL for use as an Image layer.
 * Runs entirely client-side — no server calls or AI cost.
 */

export interface BadgeRenderOptions {
  features: string[];
  style: "pill" | "rounded" | "tag";
  layout: "vertical" | "scattered";
  pillColor: string;
  textColor: string;
  showIcon: boolean;
  fontSize: number;
  canvasWidth: number;
  canvasHeight: number;
}

interface MeasuredBadge {
  text: string;
  textWidth: number;
  badgeWidth: number;
  badgeHeight: number;
}

function getBorderRadius(style: BadgeRenderOptions["style"], height: number): number {
  switch (style) {
    case "pill":
      return height / 2;
    case "rounded":
      return 12;
    case "tag":
      return 6;
  }
}

function measureFeatures(
  features: string[],
  fontSize: number,
  showIcon: boolean
): MeasuredBadge[] {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  ctx.font = `${fontSize}px "Poppins", "Inter", sans-serif`;

  const paddingX = 24;
  const paddingY = 16;
  const iconSpace = showIcon ? 24 : 0;

  return features.map((text) => {
    const textWidth = ctx.measureText(text).width;
    const badgeWidth = textWidth + paddingX * 2 + iconSpace;
    const badgeHeight = fontSize + paddingY;
    return { text, textWidth, badgeWidth, badgeHeight };
  });
}

function layoutVertical(
  badges: MeasuredBadge[],
  canvasWidth: number
): { x: number; y: number; badge: MeasuredBadge }[] {
  const gap = 14;
  let y = 10;
  return badges.map((badge) => {
    const x = (canvasWidth - badge.badgeWidth) / 2;
    const result = { x, y, badge };
    y += badge.badgeHeight + gap;
    return result;
  });
}

function layoutScattered(
  badges: MeasuredBadge[],
  canvasWidth: number
): { x: number; y: number; badge: MeasuredBadge }[] {
  const gap = 12;
  const results: { x: number; y: number; badge: MeasuredBadge }[] = [];

  // Pack badges into rows, alternating left/right offset
  let y = 10;
  let row: MeasuredBadge[] = [];
  let rowWidth = 0;
  const rows: MeasuredBadge[][] = [];

  for (const badge of badges) {
    if (rowWidth + badge.badgeWidth + (row.length > 0 ? gap : 0) > canvasWidth - 20) {
      rows.push(row);
      row = [badge];
      rowWidth = badge.badgeWidth;
    } else {
      rowWidth += badge.badgeWidth + (row.length > 0 ? gap : 0);
      row.push(badge);
    }
  }
  if (row.length > 0) rows.push(row);

  for (let ri = 0; ri < rows.length; ri++) {
    const currentRow = rows[ri];
    const totalWidth = currentRow.reduce((sum, b) => sum + b.badgeWidth, 0) + (currentRow.length - 1) * gap;
    // Alternate offset: even rows center, odd rows offset slightly
    const baseX = (canvasWidth - totalWidth) / 2 + (ri % 2 === 1 ? 15 : 0);
    let x = baseX;
    const rowHeight = Math.max(...currentRow.map((b) => b.badgeHeight));

    for (const badge of currentRow) {
      results.push({ x, y, badge });
      x += badge.badgeWidth + gap;
    }
    y += rowHeight + gap;
  }

  return results;
}

// Simple decorative icon SVG paths (small circles/stars)
const ICON_SYMBOLS = [
  "✓", "★", "♦", "●", "◆", "▸", "♥", "⚡", "✦", "◉",
];

export function renderBadgesSVG(options: BadgeRenderOptions): string {
  const {
    features,
    style,
    layout,
    pillColor,
    textColor,
    showIcon,
    fontSize,
    canvasWidth,
  } = options;

  if (features.length === 0) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="1"></svg>`;
  }

  const measured = measureFeatures(features, fontSize, showIcon);
  const positioned =
    layout === "vertical"
      ? layoutVertical(measured, canvasWidth)
      : layoutScattered(measured, canvasWidth);

  // Calculate total height
  const maxY = Math.max(...positioned.map((p) => p.y + p.badge.badgeHeight));
  const svgHeight = maxY + 10;

  const pillOpacity = pillColor === "transparent" ? 0 : 1;
  const hasBorder = pillColor === "transparent" || pillColor === "#ffffff" || pillColor === "rgba(255,255,255,0.3)";

  let svgContent = "";
  positioned.forEach(({ x, y, badge }, i) => {
    const rx = getBorderRadius(style, badge.badgeHeight);
    const iconOffset = showIcon ? 20 : 0;

    // Badge background
    svgContent += `<rect x="${x}" y="${y}" width="${badge.badgeWidth}" height="${badge.badgeHeight}" rx="${rx}" ry="${rx}" fill="${pillColor}" opacity="${pillOpacity}" ${hasBorder ? `stroke="${textColor}" stroke-width="1.5" stroke-opacity="0.5"` : ""} />`;

    // Icon (if enabled)
    if (showIcon) {
      const iconX = x + 16;
      const iconY = y + badge.badgeHeight / 2 + 1;
      const icon = ICON_SYMBOLS[i % ICON_SYMBOLS.length];
      svgContent += `<text x="${iconX}" y="${iconY}" fill="${textColor}" font-size="${fontSize - 2}" font-family="sans-serif" dominant-baseline="central" text-anchor="start">${icon}</text>`;
    }

    // Badge text
    const textX = x + 24 + iconOffset;
    const textY = y + badge.badgeHeight / 2 + 1;
    svgContent += `<text x="${textX}" y="${textY}" fill="${textColor}" font-size="${fontSize}" font-family="Poppins, Inter, sans-serif" font-weight="500" dominant-baseline="central" text-anchor="start">${escapeXml(badge.text)}</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${svgHeight}">${svgContent}</svg>`;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Convert SVG string to PNG data URL via offscreen canvas.
 * This ensures consistent rendering in Fabric.js.
 */
export function badgeSVGToDataUrl(
  svgString: string,
  scale: number = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, "image/svg+xml");
    const svgEl = doc.documentElement;
    const width = parseInt(svgEl.getAttribute("width") || "540");
    const height = parseInt(svgEl.getAttribute("height") || "100");

    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(scale, scale);

    const img = new Image();
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to render badge SVG"));
    };
    img.src = url;
  });
}
