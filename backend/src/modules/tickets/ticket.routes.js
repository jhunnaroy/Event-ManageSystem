import express from "express";

import { protect } from "../../middleware/auth.middleware.js";

import {
    create,
    getAll,
    getSingle,
    update,
    remove,
    activate,
    deactivate,
    getPublicTickets,
} from "./ticket.controller.js";

const router = express.Router();

// ========================================
// Public Ticket Routes
// ========================================

// Get available tickets for published event
router.get("/public/:eventId", getPublicTickets);

// ========================================
// Organization Protected Routes
// ========================================

router.use(protect);

// Event ticket routes
router.post("/:eventId", create);
router.get("/event/:eventId", getAll);

// Individual ticket routes
router.get("/:ticketId", getSingle);
router.put("/:ticketId", update);
router.delete("/:ticketId", remove);

// Ticket status routes
router.patch("/:ticketId/activate", activate);
router.patch("/:ticketId/deactivate", deactivate);

export default router;