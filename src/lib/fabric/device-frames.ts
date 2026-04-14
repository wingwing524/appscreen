import { Canvas, Rect, Circle, FabricObject } from "fabric";
import type { DeviceFrame } from "@/types/editor";

const DEVICE_FRAME_PREFIX = "__device_frame_";
const SCREEN_CLIP_ID = "__screen_clip__";

function isFrameObject(obj: FabricObject): boolean {
  const id = (obj as unknown as Record<string, string>).id || "";
  return id.startsWith(DEVICE_FRAME_PREFIX) || id === SCREEN_CLIP_ID;
}

function createPhoneBezel(
  device: DeviceFrame,
  bodyColor: string = "#1a1a1a",
  bezelColor: string = "#111111",
  accentColor: string = "#333333"
): FabricObject[] {
  const objects: FabricObject[] = [];
  let idx = 0;
  const tag = (obj: FabricObject) => {
    (obj as unknown as Record<string, string>).id = `${DEVICE_FRAME_PREFIX}${idx++}`;
    obj.set({ selectable: false, evented: false });
    return obj;
  };

  // Outer body
  objects.push(
    tag(new Rect({ left: 4, top: 4, width: 532, height: 952, rx: 54, ry: 54, fill: bodyColor, stroke: accentColor, strokeWidth: 2 }))
  );
  // Inner bezel
  objects.push(
    tag(new Rect({ left: 10, top: 10, width: 520, height: 940, rx: 50, ry: 50, fill: bezelColor }))
  );
  // Screen (white area where user content goes)
  objects.push(
    tag(new Rect({
      left: device.screenOffset.x,
      top: device.screenOffset.y,
      width: device.screenSize.width,
      height: device.screenSize.height,
      rx: 20, ry: 20, fill: "#ffffff",
    }))
  );
  // Dynamic island
  objects.push(
    tag(new Rect({ left: 210, top: 22, width: 120, height: 28, rx: 14, ry: 14, fill: "#000000" }))
  );
  // Camera
  objects.push(
    tag(new Circle({ left: 247, top: 32, radius: 5, fill: "#1a1a2e", stroke: accentColor, strokeWidth: 0.5 }))
  );
  // Home indicator
  objects.push(
    tag(new Rect({ left: 200, top: 920, width: 140, height: 4, rx: 2, ry: 2, fill: accentColor }))
  );

  return objects;
}

function createTabletBezel(device: DeviceFrame): FabricObject[] {
  const objects: FabricObject[] = [];
  let idx = 0;
  const tag = (obj: FabricObject) => {
    (obj as unknown as Record<string, string>).id = `${DEVICE_FRAME_PREFIX}${idx++}`;
    obj.set({ selectable: false, evented: false });
    return obj;
  };

  objects.push(
    tag(new Rect({ left: 4, top: 4, width: 532, height: 692, rx: 30, ry: 30, fill: "#1a1a1a", stroke: "#333", strokeWidth: 2 }))
  );
  objects.push(
    tag(new Rect({ left: 10, top: 10, width: 520, height: 680, rx: 26, ry: 26, fill: "#111111" }))
  );
  objects.push(
    tag(new Rect({
      left: device.screenOffset.x,
      top: device.screenOffset.y,
      width: device.screenSize.width,
      height: device.screenSize.height,
      rx: 8, ry: 8, fill: "#ffffff",
    }))
  );
  objects.push(
    tag(new Circle({ left: 267, top: 12, radius: 3.5, fill: "#1a1a2e", stroke: "#333", strokeWidth: 0.5 }))
  );

  return objects;
}

export async function applyDeviceFrame(
  canvas: Canvas,
  device: DeviceFrame
): Promise<void> {
  removeDeviceFrame(canvas);

  const colors: Record<string, [string, string, string]> = {
    "iphone-16-pro-max": ["#1a1a1a", "#111111", "#333333"],
    "iphone-15-pro": ["#2a2a2a", "#111111", "#444444"],
    "pixel-8-pro": ["#1d1d1d", "#0d0d0d", "#383838"],
    "galaxy-s24": ["#1e1e1e", "#0a0a0a", "#3a3a3a"],
  };

  let frameObjects: FabricObject[];

  if (device.deviceType === "tablet") {
    frameObjects = createTabletBezel(device);
  } else {
    const [body, bezel, accent] = colors[device.slug] || ["#1a1a1a", "#111111", "#333333"];
    frameObjects = createPhoneBezel(device, body, bezel, accent);
  }

  // Add all bezel parts at the bottom of the stack
  for (let i = 0; i < frameObjects.length; i++) {
    canvas.add(frameObjects[i]);
    canvas.sendObjectToBack(frameObjects[i]);
  }

  // Reverse order so outer body is at very bottom
  const allObjects = canvas.getObjects();
  const frameObjs = allObjects.filter(isFrameObject);
  frameObjs.reverse().forEach((obj) => canvas.sendObjectToBack(obj));

  // Set canvas background to transparent so bezel corners look correct
  canvas.backgroundColor = "transparent";
  canvas.requestRenderAll();
}

export function removeDeviceFrame(canvas: Canvas): void {
  const toRemove = canvas.getObjects().filter(isFrameObject);
  toRemove.forEach((obj) => canvas.remove(obj));
  canvas.backgroundColor = "#ffffff";
  canvas.requestRenderAll();
}

export function hasDeviceFrame(canvas: Canvas): boolean {
  return canvas.getObjects().some(isFrameObject);
}
