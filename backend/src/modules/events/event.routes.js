import express from "express";

import {
    create,
    getAll,
    getSingle,
    update,
    remove,
    publish,
    unpublish,
    getPublicEvents,
    getPublicEventById,
} from "./event.controller.js";

import { protect } from "../../middleware/auth.middleware.js";
import { uploadBanner } from "../../middleware/upload.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import {
    createEventSchema,
    updateEventSchema,
} from "../../validators/event.validator.js";

const router = express.Router();

// ========================================
// PUBLIC ROUTES
// ========================================

// Get all published events
router.get("/public", getPublicEvents);

// Get single published event
router.get("/public/:id", getPublicEventById);


// ========================================
// ORGANIZATION PROTECTED ROUTES
// ========================================

// Create event
router.post(
    "/",
    protect,
    uploadBanner,
    validate(createEventSchema),
    create
);

// Get organization's events
router.get(
    "/my-events",
    protect,
    getAll
);

// Get single organization event
router.get(
    "/:id",
    protect,
    getSingle
);

// Update event
router.put(
    "/:id",
    protect,
    uploadBanner,
    validate(updateEventSchema),
    update
);

// Delete event
router.delete(
    "/:id",
    protect,
    remove
);

// Publish event
router.patch(
    "/:id/publish",
    protect,
    publish
);

// Unpublish event
router.patch(
    "/:id/unpublish",
    protect,
    unpublish
);

export default router;