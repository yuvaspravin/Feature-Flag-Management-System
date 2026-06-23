import { z } from "zod";

// Schema for creating a feature
export const createFeatureSchema = z.object({
  featureKey: z
    .string()
    .trim()
    .min(3, "Feature key must be at least 3 characters"),

  enabled: z.boolean(),
});

// Schema for updating a feature

export const updateFeatureSchema = z.object({
  featureKey: z.string().trim().min(3),

  enabled: z.boolean(),
});

// Schema for checking if a feature exists

export const checkFeatureSchema = z.object({
  organizationId: z.number(),

  featureKey: z.string(),
});
