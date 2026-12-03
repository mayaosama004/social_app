import { z } from "zod";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    bio: z.string().max(250).optional(),
    avatar: z.string().url().optional(),
  }),
});

export const privacySettingsSchema = z.object({
  body: z.object({
    isPrivate: z.boolean(),
  }),
});