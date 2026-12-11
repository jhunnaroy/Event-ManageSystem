import express from "express";

import { protect } from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import { registrationSchema } from "../../validators/registration.validator.js";

import {
    register,
    getAll,
    getSingle,
    cancel,
    getOrganizationRegistrations,
    getAttendees,
    checkIn,
    checkOut,
    remove,
} from "./registration.controller.js";

const router = express.Router();

// Public registration
router.post(
    "/public/:eventSlug",
    validate(registrationSchema),
    register
);

// Organization protected routes
// Specific routes must come before /:registrationId

router.get("/organization", protect, getOrganizationRegistrations);


router.get("/attendees", protect, getAttendees);

router.get("/event/:eventId", protect, getAll);

// Dynamic routes last
router.get("/:registrationId", protect, getSingle);

router.patch("/:registrationId/cancel", protect, cancel);

router.patch("/:registrationId/check-in", protect, checkIn);

router.patch("/:registrationId/check-out", protect, checkOut);

// Organization protected routes

router.get("/organization", protect, getOrganizationRegistrations);

router.get("/attendees", protect, getAttendees);

router.get("/event/:eventId", protect, getAll);

router.get("/:registrationId", protect, getSingle);

router.patch("/:registrationId/cancel", protect, cancel);

router.patch("/:registrationId/check-in", protect, checkIn);

router.patch("/:registrationId/check-out", protect, checkOut);

router.delete("/:registrationId", protect, remove);

export default router;