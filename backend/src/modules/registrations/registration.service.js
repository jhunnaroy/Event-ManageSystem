import mongoose from "mongoose";

import Event from "../events/event.model.js";
import Ticket from "../tickets/ticket.model.js";
import RegistrationForm from "../registration-form/registrationForm.model.js";
import Registration from "./registration.model.js";

import ApiError from "../../utils/ApiError.js";
import generateRegistrationId from "../../utils/generateRegistrationId.js";

// Validate participant answers
const validateAnswers = (fields, answers = []) => {
    if (!Array.isArray(answers)) {
        throw ApiError.badRequest("Invalid registration answers");
    }

    const enabledFields = fields.filter((field) => field.enabled);

    const submittedFieldIds = new Set();

    // Check duplicate field IDs
    for (const answer of answers) {
        if (
            !answer.fieldId ||
            submittedFieldIds.has(answer.fieldId)
        ) {
            throw ApiError.badRequest(
                "Duplicate or invalid form field submitted"
            );
        }

        submittedFieldIds.add(answer.fieldId);
    }

    const validatedAnswers = [];

    for (const field of enabledFields) {
        const answer = answers.find(
            (item) => item.fieldId === field.fieldId
        );

        const value = answer?.value;

        // Required field validation
        if (
            field.required &&
            (
                value === undefined ||
                value === null ||
                value === "" ||
                (Array.isArray(value) && value.length === 0)
            )
        ) {
            throw ApiError.badRequest(`${field.label} is required`);
        }

        if (value === undefined || value === null || value === "") {
            continue;
        }

        // String validation
        if (
            ["text", "textarea", "email", "phone", "date", "file"].includes(field.type) &&
            typeof value !== "string"
        ) {
            throw ApiError.badRequest(`Invalid value for ${field.label}`);
        }

        // Number validation
        if (field.type === "number" && !Number.isFinite(Number(value))) {
            throw ApiError.badRequest(`${field.label} must be a valid number`);
        }

        // Email validation
        if (field.type === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                throw ApiError.badRequest(`Invalid email for ${field.label}`);
            }
        }

        // Dropdown and radio validation
        if (
            ["dropdown", "radio"].includes(field.type) &&
            !field.options.includes(value)
        ) {
            throw ApiError.badRequest(`Invalid option for ${field.label}`);
        }

        // Checkbox validation
        if (field.type === "checkbox") {
            if (
                !Array.isArray(value) ||
                !value.every((item) => field.options.includes(item))
            ) {
                throw ApiError.badRequest(`Invalid selection for ${field.label}`);
            }
        }

        // Custom field validation
        const validation = field.validation || {};

        if (
            typeof value === "string" &&
            validation.minLength !== undefined &&
            value.length < validation.minLength
        ) {
            throw ApiError.badRequest(`${field.label} is too short`);
        }

        if (
            typeof value === "string" &&
            validation.maxLength !== undefined &&
            value.length > validation.maxLength
        ) {
            throw ApiError.badRequest(`${field.label} is too long`);
        }

        if (field.type === "number") {
            if (
                validation.min !== undefined &&
                Number(value) < validation.min
            ) {
                throw ApiError.badRequest(`${field.label} is below minimum value`);
            }

            if (
                validation.max !== undefined &&
                Number(value) > validation.max
            ) {
                throw ApiError.badRequest(`${field.label} exceeds maximum value`);
            }
        }

        validatedAnswers.push({
            fieldId: field.fieldId,
            fieldName: field.name,
            label: field.label,
            value,
        });
    }

    // Reject unknown or disabled fields
    const allowedFieldIds = new Set(
        enabledFields.map((field) => field.fieldId)
    );

    for (const answer of answers) {
        if (!allowedFieldIds.has(answer.fieldId)) {
            throw ApiError.badRequest("Invalid registration form field");
        }
    }

    return validatedAnswers;
};

// Create public event registration
export const createRegistration = async (eventSlug, data) => {
    const session = await mongoose.startSession();

    let registration;

    try {
        await session.withTransaction(async () => {

            // Find published event
            const event = await Event.findOne({
                slug: eventSlug,
                status: "published",
                registrationOpen: true,
            }).session(session);

            if (!event) {
                throw ApiError.notFound(
                    "Event not found or registration is closed"
                );
            }

            const now = new Date();

            if (
                event.registrationStartDate &&
                now < event.registrationStartDate
            ) {
                throw ApiError.badRequest("Registration has not started yet");
            }

            if (
                event.registrationEndDate &&
                now > event.registrationEndDate
            ) {
                throw ApiError.badRequest("Registration deadline has passed");
            }

            // Participant details
            const email = data.participantEmail?.trim().toLowerCase();
            const participantName = data.participantName?.trim();

            if (!email) {
                throw ApiError.badRequest("Participant email is required");
            }

            if (!participantName) {
                throw ApiError.badRequest("Participant name is required");
            }

            // Check duplicate registration
            const existingRegistration = await Registration.findOne({
                eventId: event._id,
                participantEmail: email,
                status: "confirmed",
            }).session(session);

            if (existingRegistration) {
                throw ApiError.conflict(
                    "You have already registered for this event"
                );
            }

            // Find published registration form
            const form = await RegistrationForm.findOne({
                eventId: event._id,
                organizationId: event.organizationId,
                isPublished: true,
            }).session(session);

            if (!form) {
                throw ApiError.notFound("Registration form is not available");
            }

            // Validate dynamic form answers
            const validatedAnswers = validateAnswers(
                form.fields,
                data.answers || []
            );

            // Reserve ticket atomically
            const ticket = await Ticket.findOneAndUpdate(
                {
                    _id: data.ticketId,
                    eventId: event._id,
                    organizationId: event.organizationId,
                    isActive: true,
                    remaining: { $gt: 0 },
                },
                {
                    $inc: {
                        sold: 1,
                        remaining: -1,
                    },
                },
                {
                    new: true,
                    session,
                }
            );

            if (!ticket) {
                throw ApiError.badRequest(
                    "Selected ticket is unavailable or sold out"
                );
            }

            // Generate registration ID
            const registrationId = generateRegistrationId();

            // Create registration
            const [createdRegistration] = await Registration.create(
                [
                    {
                        registrationId,
                        eventId: event._id,
                        organizationId: event.organizationId,
                        ticketId: ticket._id,
                        participantName,
                        participantEmail: email,
                        participantPhone: data.participantPhone || "",
                        answers: validatedAnswers,
                        status: "confirmed",
                    },
                ],
                { session }
            );

            // Update event registration count
            await Event.updateOne(
                { _id: event._id },
                {
                    $inc: {
                        totalRegistrations: 1,
                    },
                },
                { session }
            );

            registration = createdRegistration;
        });

        return registration;

    } finally {
        await session.endSession();
    }
};

// Get all registrations for an organization's event
export const getEventRegistrations = async (organizationId, eventId) => {

    const event = await Event.findOne({
        _id: eventId,
        organizationId,
    });

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return Registration.find({
        eventId,
        organizationId,
    })
        .populate("ticketId", "ticketName category")
        .sort({ createdAt: -1 });
};

// Get single registration
export const getRegistrationById = async (
    organizationId,
    registrationId
) => {

    const registration = await Registration.findOne({
        _id: registrationId,
        organizationId,
    }).populate("ticketId", "ticketName category");

    if (!registration) {
        throw ApiError.notFound("Registration not found");
    }

    return registration;
};

// Cancel registration
export const cancelRegistration = async (
    organizationId,
    registrationId
) => {

    const session = await mongoose.startSession();

    let registration;

    try {
        await session.withTransaction(async () => {

            const existing = await Registration.findOne({
                _id: registrationId,
                organizationId,
                status: "confirmed",
            }).session(session);

            if (!existing) {
                throw ApiError.notFound(
                    "Registration not found or already cancelled"
                );
            }

            // Cancel registration
            existing.status = "cancelled";

            await existing.save({ session });

            // Restore ticket availability
            const ticketUpdate = await Ticket.updateOne(
                {
                    _id: existing.ticketId,
                    organizationId,
                    sold: { $gt: 0 },
                },
                {
                    $inc: {
                        sold: -1,
                        remaining: 1,
                    },
                },
                { session }
            );

            if (ticketUpdate.matchedCount !== 1) {
                throw ApiError.internal("Unable to restore ticket availability");
            }

            // Update event registration count
            await Event.updateOne(
                {
                    _id: existing.eventId,
                    organizationId,
                    totalRegistrations: { $gt: 0 },
                },
                {
                    $inc: {
                        totalRegistrations: -1,
                    },
                },
                { session }
            );

            registration = existing;
        });

        return registration;

    } finally {
        await session.endSession();
    }
};

// Get all registrations for logged-in organization
export const getOrganizationRegistrations = async (organizationId) => {
    return Registration.find({ organizationId })
        .populate("eventId", "eventName eventDate slug")
        .populate("ticketId", "ticketName category")
        .sort({ createdAt: -1 });
};


// Get attendees for logged-in organization
export const getAttendees = async (organizationId) => {
    return Registration.find({
        organizationId,
        status: "confirmed",
    })
        .populate("eventId", "eventName eventDate")
        .populate("ticketId", "ticketName category")
        .sort({ createdAt: -1 });
};


// Check in participant
export const checkInRegistration = async (
    organizationId,
    registrationId
) => {
    const registration = await Registration.findOne({
        _id: registrationId,
        organizationId,
        status: "confirmed",
    });

    if (!registration) {
        throw ApiError.notFound("Registration not found");
    }

    if (registration.attendanceStatus === "checked_in") {
        throw ApiError.badRequest("Participant is already checked in");
    }

    registration.attendanceStatus = "checked_in";
    registration.checkedInAt = new Date();

    await registration.save();

    return registration;
};


// Undo check-in
export const checkOutRegistration = async (
    organizationId,
    registrationId
) => {
    const registration = await Registration.findOne({
        _id: registrationId,
        organizationId,
        status: "confirmed",
    });

    if (!registration) {
        throw ApiError.notFound("Registration not found");
    }

    registration.attendanceStatus = "not_checked_in";
    registration.checkedInAt = null;

    await registration.save();

    return registration;
};  



   






// ==========================================
// DELETE REGISTRATION
// ==========================================




export const deleteRegistration = async (organizationId, registrationId) => {
    const session = await mongoose.startSession();

    try {
        let deletedRegistration;

        await session.withTransaction(async () => {
            const registration = await Registration.findOne({
                _id: registrationId,
                organizationId,
            }).session(session);

            if (!registration) {
                throw ApiError.notFound("Registration not found");
            }

            // Restore ticket availability for confirmed registrations.
            if (registration.status === "confirmed") {
                const ticketUpdate = await Ticket.updateOne(
                    {
                        _id: registration.ticketId,
                        organizationId,
                        sold: { $gt: 0 },
                    },
                    {
                        $inc: {
                            sold: -1,
                            remaining: 1,
                        },
                    },
                    { session }
                );

                if (ticketUpdate.matchedCount !== 1) {
                    throw ApiError.internal(
                        "Unable to restore ticket availability"
                    );
                }

                await Event.updateOne(
                    {
                        _id: registration.eventId,
                        organizationId,
                        totalRegistrations: { $gt: 0 },
                    },
                    {
                        $inc: {
                            totalRegistrations: -1,
                        },
                    },
                    { session }
                );
            }

            await Registration.deleteOne(
                {
                    _id: registration._id,
                    organizationId,
                },
                { session }
            );

            deletedRegistration = registration;
        });

        return deletedRegistration;
    } finally {
        await session.endSession();
    }
};