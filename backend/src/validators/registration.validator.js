import { z } from "zod";

export const registrationSchema = z.object({
    participantName: z
        .string()
        .trim()
        .min(2, "Participant name is required"),

    participantEmail: z
        .string()
        .trim()
        .email("Please enter a valid email"),

    participantPhone: z
        .string()
        .optional()
        .default(""),

    ticketId: z
        .string()
        .min(1, "Please select a ticket"),

    answers: z
        .array(
            z.object({
                fieldId: z.string().min(1, "Field ID is required"),
                value: z.unknown(),
            })
        )
        .default([]),
});