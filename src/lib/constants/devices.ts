import type { DeviceFrame } from "@/types/editor";

export const DEVICE_FRAMES: DeviceFrame[] = [
  {
    slug: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    platform: "ios",
    deviceType: "phone",
    exportWidth: 1320,
    exportHeight: 2868,
    frameImageUrl: "/devices/iphone-16-pro-max.svg",
    screenOffset: { x: 42, y: 58 },
    screenSize: { width: 456, height: 844 },
    frameSize: { width: 540, height: 960 },
    colors: [
      {
        name: "Natural Titanium",
        frameUrl: "/devices/iphone-16-pro-max.svg",
      },
    ],
  },
  {
    slug: "iphone-15-pro",
    name: "iPhone 15 Pro",
    platform: "ios",
    deviceType: "phone",
    exportWidth: 1290,
    exportHeight: 2796,
    frameImageUrl: "/devices/iphone-15-pro.svg",
    screenOffset: { x: 42, y: 58 },
    screenSize: { width: 456, height: 844 },
    frameSize: { width: 540, height: 960 },
    colors: [
      { name: "Natural Titanium", frameUrl: "/devices/iphone-15-pro.svg" },
    ],
  },
  {
    slug: "ipad-pro-13",
    name: 'iPad Pro 13"',
    platform: "ios",
    deviceType: "tablet",
    exportWidth: 2064,
    exportHeight: 2752,
    frameImageUrl: "/devices/ipad-pro-13.svg",
    screenOffset: { x: 30, y: 30 },
    screenSize: { width: 480, height: 640 },
    frameSize: { width: 540, height: 700 },
    colors: [
      { name: "Space Black", frameUrl: "/devices/ipad-pro-13.svg" },
    ],
  },
  {
    slug: "pixel-8-pro",
    name: "Pixel 8 Pro",
    platform: "android",
    deviceType: "phone",
    exportWidth: 1080,
    exportHeight: 1920,
    frameImageUrl: "/devices/pixel-8-pro.svg",
    screenOffset: { x: 42, y: 58 },
    screenSize: { width: 456, height: 844 },
    frameSize: { width: 540, height: 960 },
    colors: [{ name: "Obsidian", frameUrl: "/devices/pixel-8-pro.svg" }],
  },
  {
    slug: "galaxy-s24",
    name: "Samsung Galaxy S24",
    platform: "android",
    deviceType: "phone",
    exportWidth: 1080,
    exportHeight: 1920,
    frameImageUrl: "/devices/galaxy-s24.svg",
    screenOffset: { x: 42, y: 58 },
    screenSize: { width: 456, height: 844 },
    frameSize: { width: 540, height: 960 },
    colors: [{ name: "Phantom Black", frameUrl: "/devices/galaxy-s24.svg" }],
  },
];

export function getDeviceBySlug(slug: string): DeviceFrame | undefined {
  return DEVICE_FRAMES.find((d) => d.slug === slug);
}

export function getDevicesByPlatform(
  platform: "ios" | "android"
): DeviceFrame[] {
  return DEVICE_FRAMES.filter((d) => d.platform === platform);
}
