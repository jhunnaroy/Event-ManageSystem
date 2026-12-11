import express from "express";

import {
    login,
    logout,
    dashboard,
    getOrganizations,
    getOrganization,
    activate,
    deactivate,
    getEvents,
    getRegistrations,
    updateEventStatus,
    getAdmins,
    createNewAdmin,
    updateExistingAdmin,
    removeAdmin,
} from "./admin.controller.js";

import { protectAdmin } from "../../middleware/admin.middleware.js";

import validate from "../../middleware/validate.middleware.js";

import {
    adminLoginSchema,
    moderateEventSchema,
} from "../../validators/admin.validator.js";

import ApiError from "../../utils/ApiError.js";

const router = express.Router();

// ========================================
// SUPER ADMIN AUTHORIZATION
// ========================================

const requireSuperAdmin = (req, res, next) => {
    if (req.admin?.role !== "superadmin") {
        return next(
            ApiError.forbidden(
                "Only Super Admin can manage admin accounts"
            )
        );
    }

    next();
};

// ========================================
// PUBLIC ADMIN AUTHENTICATION
// ========================================

router.post(
    "/login",
    validate(adminLoginSchema),
    login
);

// ========================================
// PROTECTED ADMIN ROUTES
// ========================================

router.post("/logout", protectAdmin, logout);

router.get("/dashboard", protectAdmin, dashboard);

// ========================================
// ORGANIZATION MANAGEMENT
// ========================================

router.get(
    "/organizations",
    protectAdmin,
    getOrganizations
);

router.get(
    "/organizations/:organizationId",
    protectAdmin,
    getOrganization
);

router.patch(
    "/organizations/:organizationId/activate",
    protectAdmin,
    activate
);

router.patch(
    "/organizations/:organizationId/deactivate",
    protectAdmin,
    deactivate
);

// ========================================
// EVENT MANAGEMENT
// ========================================

router.get(
    "/events",
    protectAdmin,
    getEvents
);

router.patch(
    "/events/:eventId/status",
    protectAdmin,
    validate(moderateEventSchema),
    updateEventStatus
);

// ========================================
// REGISTRATION MANAGEMENT
// ========================================

router.get(
    "/registrations",
    protectAdmin,
    getRegistrations
);

// ========================================
// ADMIN MANAGEMENT
// SUPER ADMIN ONLY
// ========================================

router.get(
    "/admins",
    protectAdmin,
    requireSuperAdmin,
    getAdmins
);

router.post(
    "/admins",
    protectAdmin,
    requireSuperAdmin,
    createNewAdmin
);

router.patch(
    "/admins/:adminId",
    protectAdmin,
    requireSuperAdmin,
    updateExistingAdmin
);

router.delete(
    "/admins/:adminId",
    protectAdmin,
    requireSuperAdmin,
    removeAdmin
);

export default router;