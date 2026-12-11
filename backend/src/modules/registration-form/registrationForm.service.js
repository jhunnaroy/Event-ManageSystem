import mongoose from "mongoose";

import RegistrationForm from "./registrationForm.model.js";
import Event from "../events/event.model.js";
import Registration from "../registrations/registration.model.js";

import ApiError from "../../utils/ApiError.js";

// ========================================
// Default Registration Fields
// ========================================

const defaultFields = [
    {
        fieldId: "full_name",
        label: "Full Name",
        name: "fullName",
        type: "text",
        placeholder: "Enter your full name",
        required: true,
        enabled: true,
        order: 1,
    },
    {
        fieldId: "email",
        label: "Email Address",
        name: "email",
        type: "email",
        placeholder: "Enter your email",
        required: true,
        enabled: true,
        order: 2,
    },
    {
        fieldId: "phone",
        label: "Phone Number",
        name: "phone",
        type: "phone",
        placeholder: "Enter your phone number",
        required: true,
        enabled: true,
        order: 3,
    },
];

// ========================================
// Validate MongoDB IDs
// ========================================

const validateIds = (organizationId, eventId) => {
    if (
        !mongoose.Types.ObjectId.isValid(organizationId) ||
        !mongoose.Types.ObjectId.isValid(eventId)
    ) {
        throw ApiError.badRequest("Invalid organization or event ID");
    }
};

// ========================================
// Check Event Ownership
// ========================================

const checkEventOwnership = async (organizationId, eventId) => {
    const event = await Event.findOne({
        _id: eventId,
        organizationId,
    });

    if (!event) {
        throw ApiError.notFound("Event not found");
    }

    return event;
};

// ========================================
// Validate Registration Fields
// ========================================

const validateFields = (fields) => {
    if (!Array.isArray(fields) || fields.length === 0) {
        throw ApiError.badRequest(
            "Add at least one registration field"
        );
    }

    if (fields.length > 50) {
        throw ApiError.badRequest(
            "Maximum 50 registration fields are allowed"
        );
    }

    const fieldIds = fields.map((field) => field.fieldId);
    const fieldNames = fields.map((field) => field.name);

    if (new Set(fieldIds).size !== fieldIds.length) {
        throw ApiError.badRequest(
            "Every registration field must have a unique fieldId"
        );
    }

    if (new Set(fieldNames).size !== fieldNames.length) {
        throw ApiError.badRequest(
            "Every registration field must have a unique name"
        );
    }

    const optionTypes = ["dropdown", "radio", "checkbox"];

    for (const field of fields) {
        if (
            optionTypes.includes(field.type) &&
            (!Array.isArray(field.options) || field.options.length === 0)
        ) {
            throw ApiError.badRequest(
                `Options are required for ${field.type} field: ${field.label}`
            );
        }

        if (
            field.validation?.minLength !== undefined &&
            field.validation?.maxLength !== undefined &&
            field.validation.minLength > field.validation.maxLength
        ) {
            throw ApiError.badRequest(
                `Minimum length cannot exceed maximum length for ${field.label}`
            );
        }

        if (
            field.validation?.min !== undefined &&
            field.validation?.max !== undefined &&
            field.validation.min > field.validation.max
        ) {
            throw ApiError.badRequest(
                `Minimum value cannot exceed maximum value for ${field.label}`
            );
        }
    }
};

// ========================================
// Create Registration Form
// ========================================

export const createRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    await checkEventOwnership(organizationId, eventId);

    const existingForm = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    if (existingForm) {
        throw ApiError.conflict(
            "Registration form already exists for this event"
        );
    }

    const form = await RegistrationForm.create({
        eventId,
        organizationId,
        fields: defaultFields,
    });

    return form;
};

// ========================================
// Get Registration Form
// ========================================

export const getRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    if (!form) {
        throw ApiError.notFound(
            "Registration form not found"
        );
    }

    return form;
};

// ========================================
// Update Registration Form
// ========================================

export const updateRegistrationForm = async (
    organizationId,
    eventId,
    data
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    if (!form) {
        throw ApiError.notFound(
            "Registration form not found"
        );
    }

    if (form.isPublished) {
        throw ApiError.badRequest(
            "Unpublish the registration form before editing it"
        );
    }

    if (data.title !== undefined) {
        form.title = data.title;
    }

    if (data.description !== undefined) {
        form.description = data.description;
    }

    if (data.fields !== undefined) {
        validateFields(data.fields);
        form.fields = data.fields;
    }

    await form.save();

    return form;
};

// ========================================
// Publish Registration Form
// ========================================

export const publishRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    if (!form) {
        throw ApiError.notFound(
            "Registration form not found"
        );
    }

    validateFields(form.fields);

    const enabledFields = form.fields.filter(
        (field) => field.enabled !== false
    );

    if (enabledFields.length === 0) {
        throw ApiError.badRequest(
            "Enable at least one registration field before publishing"
        );
    }

    form.isPublished = true;

    await form.save();

    return form;
};

// ========================================
// Unpublish Registration Form
// ========================================

export const unpublishRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOneAndUpdate(
        {
            eventId,
            organizationId,
        },
        {
            $set: {
                isPublished: false,
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!form) {
        throw ApiError.notFound(
            "Registration form not found"
        );
    }

    return form;
};

// ========================================
// Delete Registration Form
// ========================================

export const deleteRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    if (!form) {
        throw ApiError.notFound(
            "Registration form not found"
        );
    }

    // Check existing registrations
    const existingRegistrations = await Registration.exists({
        eventId,
        organizationId,
    });

    if (existingRegistrations) {
        throw ApiError.conflict(
            "Cannot delete a registration form that has existing registrations"
        );
    }

    await form.deleteOne();

    return form;
};

// ========================================
// Get Published Registration Form (Public)
// ========================================

// export const getPublicRegistrationForm = async (eventId) => {
//     if (!mongoose.Types.ObjectId.isValid(eventId)) {
//         throw ApiError.badRequest("Invalid event ID");
//     }

//     const form = await RegistrationForm.findOne({
//         eventId,
//         isPublished: true,
//     }).select("eventId title description fields isPublished");

//     if (!form) {
//         throw ApiError.notFound(
//             "Published registration form not found"
//         );
//     }

//     return form;
// };

export const getPublicRegistrationForm = async (eventId) => {
    console.log("Requested Event ID:", eventId);

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        throw ApiError.badRequest("Invalid event ID");
    }

    const forms = await RegistrationForm.find({
        eventId: new mongoose.Types.ObjectId(eventId),
    }).select("eventId organizationId isPublished title");

    console.log("Forms Found:", JSON.stringify(forms, null, 2));

    const form = await RegistrationForm.findOne({
        eventId: new mongoose.Types.ObjectId(eventId),
        isPublished: true,
    }).select("eventId title description fields isPublished");

    console.log("Published Form:", form);

    if (!form) {
        throw ApiError.notFound("Published registration form not found");
    }

    return form;
};

// ========================================
// Automatically Create & Publish Form
// ========================================

export const autoPublishRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    await checkEventOwnership(organizationId, eventId);

    let form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    // Create form if it does not exist
    if (!form) {
        form = await RegistrationForm.create({
            eventId,
            organizationId,
            fields: defaultFields,
            isPublished: true,
        });
    } else {
        // Add default fields only if existing form has no fields
        if (!form.fields || form.fields.length === 0) {
            form.fields = defaultFields;
        }

        // Publish existing form without replacing custom fields
        form.isPublished = true;

        await form.save();
    }

    return form;
};


// ========================================
// Automatically Unpublish Form
// ========================================

export const autoUnpublishRegistrationForm = async (
    organizationId,
    eventId
) => {
    validateIds(organizationId, eventId);

    const form = await RegistrationForm.findOne({
        eventId,
        organizationId,
    });

    // Form does not exist: nothing to unpublish
    if (!form) {
        return null;
    }

    form.isPublished = false;

    await form.save();

    return form;
};