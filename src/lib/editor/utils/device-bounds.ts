import { CANVAS_WIDTH, CANVAS_HEIGHT, type DeviceConfig } from "../types";
import { getDeviceBySlug } from "@/lib/constants/devices";

export interface DeviceBounds {
  /** Device frame bounds on canvas */
  frame: { left: number; top: number; width: number; height: number };
  /** Screen area bounds on canvas (where screenshot renders) */
  screen: {
    left: number;
    top: number;
    width: number;
    height: number;
    rx: number;
    ry: number;
  };
  /** Uniform scale factor applied */
  scaleFactor: number;
}

export function computeDeviceBounds(
  config: DeviceConfig
): DeviceBounds | null {
  const device = getDeviceBySlug(config.deviceSlug);
  if (!device) return null;

  const scale = config.scale ?? 0.65;

  // Scale frame dimensions
  const frameW = device.frameSize.width * scale;
  const frameH = device.frameSize.height * scale;

  // Center horizontally
  const frameLeft = (CANVAS_WIDTH - frameW) / 2;

  // Vertical position
  let frameTop: number;
  switch (config.verticalPosition) {
    case "top":
      frameTop = 40;
      break;
    case "bottom":
      // 15% overflow at bottom for "emerging from below" effect
      frameTop = CANVAS_HEIGHT - frameH + frameH * 0.15;
      break;
    case "center":
    default:
      frameTop = (CANVAS_HEIGHT - frameH) / 2;
      break;
  }

  // Screen area: scale offset and size, position relative to frame
  const screenLeft = frameLeft + device.screenOffset.x * scale;
  const screenTop = frameTop + device.screenOffset.y * scale;
  const screenW = device.screenSize.width * scale;
  const screenH = device.screenSize.height * scale;
  const screenRx = 20 * scale;

  return {
    frame: { left: frameLeft, top: frameTop, width: frameW, height: frameH },
    screen: {
      left: screenLeft,
      top: screenTop,
      width: screenW,
      height: screenH,
      rx: screenRx,
      ry: screenRx,
    },
    scaleFactor: scale,
  };
}
