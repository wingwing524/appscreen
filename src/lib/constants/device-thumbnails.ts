import { DEVICE_FRAMES } from "./devices";

export interface DeviceThumbnail {
  slug: string;
  label: string;
  style: "flat" | "3d" | "handheld";
  platform: "ios" | "android";
  color: string;
}

/**
 * Build thumbnails from the existing DEVICE_FRAMES with added style metadata.
 */
const BASE_DEVICE_THUMBNAILS: DeviceThumbnail[] = DEVICE_FRAMES.map(
  (device) => ({
    slug: device.slug,
    label: device.name,
    style: "flat" as const,
    platform: device.platform,
    color:
      device.colors[0]?.name === "Space Black"
        ? "#1C1C1E"
        : device.colors[0]?.name === "Obsidian"
          ? "#2D2D2D"
          : device.colors[0]?.name === "Phantom Black"
            ? "#1A1A2E"
            : "#8A8A8E", // Natural Titanium / default
  })
);

/**
 * Additional placeholder devices that show the structure for upcoming
 * style variants. These reuse existing device slugs until dedicated
 * assets are added.
 */
const EXTRA_DEVICE_THUMBNAILS: DeviceThumbnail[] = [
  {
    slug: "iphone-16-pro-max",
    label: "iPhone 17 Air",
    style: "flat",
    platform: "ios",
    color: "#C4B5A0",
  },
  {
    slug: "iphone-16-pro-max",
    label: "3D iPhone",
    style: "3d",
    platform: "ios",
    color: "#8A8A8E",
  },
  {
    slug: "iphone-15-pro",
    label: "Handheld iPhone",
    style: "handheld",
    platform: "ios",
    color: "#8A8A8E",
  },
];

export const DEVICE_THUMBNAILS: DeviceThumbnail[] = [
  ...BASE_DEVICE_THUMBNAILS,
  ...EXTRA_DEVICE_THUMBNAILS,
];

export function getDeviceThumbnailsByPlatform(
  platform: "ios" | "android"
): DeviceThumbnail[] {
  return DEVICE_THUMBNAILS.filter((d) => d.platform === platform);
}

export function getDeviceThumbnailsByStyle(
  style: "flat" | "3d" | "handheld"
): DeviceThumbnail[] {
  return DEVICE_THUMBNAILS.filter((d) => d.style === style);
}
