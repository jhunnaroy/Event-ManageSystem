import { z } from "zod";

// Organization Registration Validation
export const registerSchema = z.object({
    organizationName: z
        .string()
        .trim()
        .min(3, "Organization name must be at least 3 characters"),

    email: z
        .string()
        .trim()
        .email("Please enter a valid email address"),

    phone: z
        .string()
        .trim()
        .min(10, "Phone number must be at least 10 digits"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),
});

// Organization Login Validation
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),
});