import { z } from "zod/v4";

export const createProjectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  platform: z.enum(["ios", "android", "both"]).default("ios"),
  templateId: z.string().uuid("Invalid template ID").optional(),
});

export const updateProjectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long").optional(),
  description: z.string().max(500, "Description too long").optional(),
  platform: z.enum(["ios", "android", "both"]).optional(),
  slides: z.array(z.record(z.string(), z.unknown())).optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
  thumbnailUrl: z.string().optional(),
});
