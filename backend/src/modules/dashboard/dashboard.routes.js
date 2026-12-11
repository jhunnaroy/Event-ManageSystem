import express from "express";

import { protect } from "../../middleware/auth.middleware.js";

import {
    getDashboard,
} from "./dashboard.controller.js";

const router = express.Router();

// Organization Dashboard
router.get("/", protect, getDashboard);

export default router;