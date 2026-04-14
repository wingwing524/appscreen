import { NextResponse } from "next/server";
import { DEVICE_FRAMES } from "@/lib/constants/devices";

export async function GET() {
  return NextResponse.json(DEVICE_FRAMES);
}
