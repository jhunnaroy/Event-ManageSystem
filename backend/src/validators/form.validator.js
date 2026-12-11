import { z } from "zod";

// Registration Form Field Validation
const fieldSchema = z.object({
    fieldId: z
        .string()
        .min(1, "Field ID is required"),

    label: z
        .string()
        .min(1, "Field label is required"),

    name: z
        .string()
        .min(1, "Field name is required"),

    type: z.enum([
        "text",
        "textarea",
        "email",
        "phone",
        "number",
        "dropdown",
        "radio",
        "checkbox",
        "date",
        "file",
    ]),

    placeholder: z.string().optional(),

    required: z.boolean().default(false),

    options: z
        .array(z.string())
        .optional()
        .default([]),

    validation: z
        .object({
            minLength: z.number().optional(),
            maxLength: z.number().optional(),
            min: z.number().optional(),
            max: z.number().optional(),
        })
        .optional(),
});

// Create Registration Form Validation
export const createFormSchema = z.object({
    title: z
        .string()
        .min(3, "Form title must be at least 3 characters"),

    description: z.string().optional(),

    fields: z
        .array(fieldSchema)
        .min(1, "At least one form field is required")
        .max(50, "Maximum 50 fields are allowed"),
});

// Update Registration Form Validation
export const updateFormSchema = createFormSchema.partial();