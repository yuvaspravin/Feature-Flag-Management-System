import { z } from "zod";

/* Super Admin Login Validation */
export const superAdminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),

  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* Organization Admin Signup Validation */
export const adminSignupSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),

  email: z.string().trim().email("Invalid email address"),

  password: z.string().min(6, "Password must be at least 6 characters"),

  organizationId: z
    .number({
      required_error: "Organization ID is required",
    })
    .int()
    .positive(),
});

/* Organization Admin Login Validatio */
export const adminLoginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),

  password: z.string().min(6),
});
