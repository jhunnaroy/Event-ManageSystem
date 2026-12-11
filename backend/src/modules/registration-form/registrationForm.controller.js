import {
    createRegistrationForm,
    getRegistrationForm,
    updateRegistrationForm,
    publishRegistrationForm,
    unpublishRegistrationForm,
    deleteRegistrationForm,
    getPublicRegistrationForm,
} from "./registrationForm.service.js";

import asyncHandler from "../../utils/asyncHandler.js";

// ========================================
// Create Registration Form
// ========================================

export const create = asyncHandler(async (req, res) => {
    const form = await createRegistrationForm(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(201).json({
        success: true,
        message: "Registration form created successfully",
        data: form,
    });
});

// ========================================
// Get Registration Form
// ========================================

export const get = asyncHandler(async (req, res) => {
    const form = await getRegistrationForm(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Registration form fetched successfully",
        data: form,
    });
});

// ========================================
// Update Registration Form
// ========================================

export const update = asyncHandler(async (req, res) => {
    const form = await updateRegistrationForm(
        req.organization.organizationId,
        req.params.eventId,
        req.body
    );

    return res.status(200).json({
        success: true,
        message: "Registration form updated successfully",
        data: form,
    });
});

// ========================================
// Publish Registration Form
// ========================================

export const publish = asyncHandler(async (req, res) => {
    const form = await publishRegistrationForm(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Registration form published successfully",
        data: form,
    });
});

// ========================================
// Unpublish Registration Form
// ========================================

export const unpublish = asyncHandler(async (req, res) => {
    const form = await unpublishRegistrationForm(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Registration form unpublished successfully",
        data: form,
    });
});

// ========================================
// Delete Registration Form
// ========================================

export const remove = asyncHandler(async (req, res) => {
    await deleteRegistrationForm(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Registration form deleted successfully",
    });
});

// export const getPublicForm = async (req, res) => {
//     const form = await getPublicRegistrationForm(req.params.eventId);

//     res.status(200).json({
//         success: true,
//         data: form,
//     });
// };

export const getPublicForm = asyncHandler(async (req, res) => {
    const form = await getPublicRegistrationForm(req.params.eventId);

    return res.status(200).json({
        success: true,
        message: "Public registration form fetched successfully",
        data: form,
    });
});