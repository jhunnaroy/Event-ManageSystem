import { z } from "zod";

// Admin Login Validation
export const adminLoginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address"),

    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),
});

// Event Moderation Validation
export const moderateEventSchema = z.object({
    status: z.enum(
        ["draft", "published", "cancelled"],
        {
            error: "Invalid event status",
        }
    ),
});