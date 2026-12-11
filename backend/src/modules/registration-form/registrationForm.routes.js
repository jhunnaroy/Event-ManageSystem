import express from "express";

import {
    create,
    get,
    update,
    publish,
    unpublish,
    remove,
    getPublicForm,
} from "./registrationForm.controller.js";

import { protect } from "../../middleware/auth.middleware.js";
import validate from "../../middleware/validate.middleware.js";

import {
    updateFormSchema,
} from "../../validators/form.validator.js";

const router = express.Router();

// ========================================
// Public Registration Form Route
// ========================================

// Participants can access published form without login
router.get(
    "/public/:eventId",
    getPublicForm
);

// ========================================
// Organization Authentication
// ========================================

router.use(protect);

// ========================================
// Organization Registration Form Routes
// ========================================

// Create Registration Form
router.post(
    "/:eventId",
    create
);

// Get Registration Form
router.get(
    "/:eventId",
    get
);

// Update Registration Form
router.put(
    "/:eventId",
    validate(updateFormSchema),
    update
);

// Publish Registration Form
router.patch(
    "/:eventId/publish",
    publish
);

// Unpublish Registration Form
router.patch(
    "/:eventId/unpublish",
    unpublish
);

// Delete Registration Form
router.delete(
    "/:eventId",
    remove
);

export default router;