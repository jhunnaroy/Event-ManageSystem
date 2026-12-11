import { z } from "zod";

// ========================================
// Theme Validation
// ========================================

const themeSchema = z.object({
    primaryColor: z.string().optional(),
    secondaryColor: z.string().optional(),
    backgroundColor: z.string().optional(),
    textColor: z.string().optional(),
    fontFamily: z.string().optional(),
});

// ========================================
// Landing Page Section Validation
// ========================================

const sectionSchema = z.object({
    type: z.enum([
        "hero",
        "about",
        "highlights",
        "schedule",
        "speakers",
        "sponsors",
        "venue",
        "faq",
        "contact",
    ]),

    title: z.string().trim().min(1),

    subtitle: z.string().optional(),

    description: z.string().optional(),

    enabled: z.boolean().default(true),

    order: z.number().int().min(1),
});

// ========================================
// Create Landing Page Validation
// ========================================

export const createLandingPageSchema = z.object({
    template: z.enum([
        "modern",
        "professional",
        "creative",
    ]).optional(),

    theme: themeSchema.optional(),

    sections: z.array(sectionSchema).min(1).max(20).optional(),
});

// ========================================
// Update Landing Page Validation
// ========================================

export const updateLandingPageSchema = z.object({
    template: z.enum([
        "modern",
        "professional",
        "creative",
    ]).optional(),

    theme: themeSchema.optional(),

    sections: z.array(sectionSchema).min(1).max(20).optional(),
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "Please provide at least one field to update",
    }
);