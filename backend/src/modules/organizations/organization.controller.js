import {
    getOrganizationProfile,
    updateOrganizationProfile,
    deleteOrganizationAccount,
} from "./organization.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";

// Get Organization Profile
export const getProfile = asyncHandler(async (req, res) => {
    const organization = await getOrganizationProfile(
        req.organization.organizationId
    );

    return res.status(200).json({
        success: true,
        message: "Organization profile fetched successfully",
        data: organization,
    });
});

// Update Organization Profile
export const updateProfile = asyncHandler(async (req, res) => {
    const organization = await updateOrganizationProfile(
        req.organization.organizationId,
        req.body
    );

    return res.status(200).json({
        success: true,
        message: "Organization profile updated successfully",
        data: organization,
    });
});

// Delete Organization Account
export const deleteAccount = asyncHandler(async (req, res) => {
    await deleteOrganizationAccount(
        req.organization.organizationId
    );

    return res.status(200).json({
        success: true,
        message: "Organization account deleted successfully",
    });
});