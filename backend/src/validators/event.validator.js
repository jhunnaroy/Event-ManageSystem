import { z } from "zod";

// Create Event Validation
export const createEventSchema = z.object({
    // Basic Information
    eventName: z
        .string()
        .trim()
        .min(3, "Event name must be at least 3 characters")
        .max(150, "Event name cannot exceed 150 characters"),

    description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters"),

    category: z
        .string()
        .trim()
        .min(2, "Event category is required"),

    // Date and Time
    eventDate: z.coerce.date({
        error: "Valid event date is required",
    }),

    startTime: z
        .string()
        .min(1, "Start time is required"),

    endTime: z
        .string()
        .min(1, "End time is required"),

    // Location
    venue: z
        .string()
        .trim()
        .min(2, "Venue is required"),

    location: z
        .string()
        .trim()
        .min(2, "Event location is required"),

    eventType: z.enum(
        ["online", "offline", "hybrid"],
        {
            error: "Invalid event type",
        }
    ),

    // Organizer Details
    organizerName: z
        .string()
        .trim()
        .optional(),

    contactEmail: z
        .string()
        .trim()
        .email("Invalid contact email")
        .optional()
        .or(z.literal("")),

    contactPhone: z
        .string()
        .trim()
        .optional(),

    // Registration Settings
    registrationStartDate: z.coerce
        .date()
        .optional(),

    registrationEndDate: z.coerce
        .date()
        .optional(),

    // Maximum Participants
    maxCapacity: z.coerce
        .number()
        .int("Maximum capacity must be a whole number")
        .positive("Maximum capacity must be greater than zero"),
});

// Update Event Validation
export const updateEventSchema = createEventSchema.partial();