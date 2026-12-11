import {
    createLandingPage,
    getLandingPage,
    updateLandingPage,
    publishLandingPage,
    unpublishLandingPage,
    deleteLandingPage,
} from "./landingPage.service.js";

import asyncHandler from "../../utils/asyncHandler.js";

// ========================================
// Create Landing Page
// ========================================

export const create = asyncHandler(async (req, res) => {
    const landingPage = await createLandingPage(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(201).json({
        success: true,
        message: "Landing page created successfully",
        data: landingPage,
    });
});

// ========================================
// Get Landing Page
// ========================================

export const get = asyncHandler(async (req, res) => {
    const landingPage = await getLandingPage(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Landing page fetched successfully",
        data: landingPage,
    });
});

// ========================================
// Update Landing Page
// ========================================

export const update = asyncHandler(async (req, res) => {
    const landingPage = await updateLandingPage(
        req.organization.organizationId,
        req.params.eventId,
        req.body
    );

    return res.status(200).json({
        success: true,
        message: "Landing page updated successfully",
        data: landingPage,
    });
});

// ========================================
// Publish Landing Page
// ========================================

export const publish = asyncHandler(async (req, res) => {
    const landingPage = await publishLandingPage(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Landing page published successfully",
        data: landingPage,
    });
});

// ========================================
// Unpublish Landing Page
// ========================================

export const unpublish = asyncHandler(async (req, res) => {
    const landingPage = await unpublishLandingPage(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Landing page unpublished successfully",
        data: landingPage,
    });
});

// ========================================
// Delete Landing Page
// ========================================

export const remove = asyncHandler(async (req, res) => {
    await deleteLandingPage(
        req.organization.organizationId,
        req.params.eventId
    );

    return res.status(200).json({
        success: true,
        message: "Landing page deleted successfully",
    });
});