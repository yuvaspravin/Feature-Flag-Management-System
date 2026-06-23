import { z } from "zod";

export const idParamSchema = z.object({
  id: z
    .string()
    .trim()
    .regex(/^\d+$/, "ID must be a valid positive integer")
    .transform(Number),
});
