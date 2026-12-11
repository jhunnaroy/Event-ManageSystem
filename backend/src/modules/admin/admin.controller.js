import {
    loginAdmin,
    getAdminDashboard,
    getAllOrganizations,
    getOrganizationById,
    activateOrganization,
    deactivateOrganization,
    getAllEvents,
    getAllRegistrations,
    moderateEvent,
} from "./admin.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";

// Cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
};

// Admin Login
export const login = asyncHandler(async (req, res) => {
    const result = await loginAdmin(req.body);

    res.cookie("adminToken", result.token, cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Admin login successful",
        admin: result.admin,
    });
});

// Admin Logout
export const logout = asyncHandler(async (req, res) => {
    res.clearCookie("adminToken", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Admin logout successful",
    });
});

// Admin Dashboard
export const dashboard = asyncHandler(async (req, res) => {
    const data = await getAdminDashboard();

    return res.status(200).json({
        success: true,
        message: "Admin dashboard fetched successfully",
        dashboard: data,
    });
});

// Get All Organizations
export const getOrganizations = asyncHandler(async (req, res) => {
    const organizations = await getAllOrganizations();

    return res.status(200).json({
        success: true,
        count: organizations.length,
        organizations,
    });
});

// Get Organization Details
export const getOrganization = asyncHandler(async (req, res) => {
    const organization = await getOrganizationById(
        req.params.organizationId
    );

    return res.status(200).json({
        success: true,
        organization,
    });
});

// Activate Organization
export const activate = asyncHandler(async (req, res) => {
    const organization = await activateOrganization(
        req.params.organizationId
    );

    return res.status(200).json({
        success: true,
        message: "Organization activated successfully",
        organization,
    });
});

// Deactivate Organization
export const deactivate = asyncHandler(async (req, res) => {
    const organization = await deactivateOrganization(
        req.params.organizationId
    );

    return res.status(200).json({
        success: true,
        message: "Organization deactivated successfully",
        organization,
    });
});

// Get All Events
export const getEvents = asyncHandler(async (req, res) => {
    const events = await getAllEvents();

    return res.status(200).json({
        success: true,
        count: events.length,
        events,
    });
});

// Get All Registrations
export const getRegistrations = asyncHandler(async (req, res) => {
    const registrations = await getAllRegistrations();

    return res.status(200).json({
        success: true,
        count: registrations.length,
        registrations,
    });
});

// Moderate Event
export const updateEventStatus = asyncHandler(async (req, res) => {
    const event = await moderateEvent(
        req.params.eventId,
        req.body.status
    );

    return res.status(200).json({
        success: true,
        message: "Event status updated successfully",
        event,
    });
});




// ========================================
// ADMIN MANAGEMENT
// ========================================

// Get All Admins
export const getAdmins = asyncHandler(async (req, res) => {
    const admins = await getAllAdmins();

    return res.status(200).json({
        success: true,
        count: admins.length,
        admins,
    });
});

// Create Admin
export const createNewAdmin = asyncHandler(async (req, res) => {
    const admin = await createAdminService(req.body);

    return res.status(201).json({
        success: true,
        message: "Admin created successfully",
        admin,
    });
});

// Update Admin
export const updateExistingAdmin = asyncHandler(async (req, res) => {
    const admin = await updateAdminService(
        req.params.adminId,
        req.body,
        req.admin.adminId
    );

    return res.status(200).json({
        success: true,
        message: "Admin updated successfully",
        admin,
    });
});

// Delete Admin
export const removeAdmin = asyncHandler(async (req, res) => {
    await deleteAdminService(
        req.params.adminId,
        req.admin.adminId
    );

    return res.status(200).json({
        success: true,
        message: "Admin deleted successfully",
    });
});