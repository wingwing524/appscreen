import type { ExportPreset } from "@/types/editor";

export const IOS_EXPORT_PRESETS: ExportPreset[] = [
  {
    name: 'iPhone 6.9"',
    slug: "iphone-6.9",
    width: 1320,
    height: 2868,
    platform: "ios",
    required: true,
  },
  {
    name: 'iPhone 6.7"',
    slug: "iphone-6.7",
    width: 1290,
    height: 2796,
    platform: "ios",
    required: false,
  },
  {
    name: 'iPhone 6.5"',
    slug: "iphone-6.5",
    width: 1284,
    height: 2778,
    platform: "ios",
    required: false,
  },
  {
    name: 'iPhone 5.5"',
    slug: "iphone-5.5",
    width: 1242,
    height: 2208,
    platform: "ios",
    required: false,
  },
  {
    name: 'iPad 13"',
    slug: "ipad-13",
    width: 2064,
    height: 2752,
    platform: "ios",
    required: false,
  },
  {
    name: 'iPad 12.9"',
    slug: "ipad-12.9",
    width: 2048,
    height: 2732,
    platform: "ios",
    required: false,
  },
];

export const ANDROID_EXPORT_PRESETS: ExportPreset[] = [
  {
    name: "Phone",
    slug: "android-phone",
    width: 1080,
    height: 1920,
    platform: "android",
    required: true,
  },
  {
    name: 'Tablet 7"',
    slug: "android-tablet-7",
    width: 1600,
    height: 2560,
    platform: "android",
    required: false,
  },
  {
    name: 'Tablet 10"',
    slug: "android-tablet-10",
    width: 1920,
    height: 3200,
    platform: "android",
    required: false,
  },
  {
    name: "Feature Graphic",
    slug: "android-feature-graphic",
    width: 1024,
    height: 500,
    platform: "android",
    required: false,
  },
];

export const ALL_EXPORT_PRESETS = [
  ...IOS_EXPORT_PRESETS,
  ...ANDROID_EXPORT_PRESETS,
];
