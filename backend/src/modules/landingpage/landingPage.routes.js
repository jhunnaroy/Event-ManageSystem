import express from "express";

import {
    create,
    get,
    update,
    publish,
    unpublish,
    remove,
} from "./landingPage.controller.js";

import { protect } from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import {
    createLandingPageSchema,
    updateLandingPageSchema,
} from "../../validators/landingPage.validator.js";

const router = express.Router();

// ========================================
// Organization Authentication
// ========================================

router.use(protect);

// ========================================
// Landing Page Routes
// ========================================

// Create Landing Page
router.post(
    "/:eventId",
    create
);

// Get Landing Page
router.get(
    "/:eventId",
    get
);

// Update Landing Page
router.put(
    "/:eventId",
    validate(updateLandingPageSchema),
    update
);

// Publish Landing Page
router.patch(
    "/:eventId/publish",
    publish
);

// Unpublish Landing Page
router.patch(
    "/:eventId/unpublish",
    unpublish
);

// Delete Landing Page
router.delete(
    "/:eventId",
    remove
);

export default router;