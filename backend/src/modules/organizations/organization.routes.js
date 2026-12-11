import express from "express";

import { protect } from "../../middleware/auth.middleware.js";

import {
    getProfile,
    updateProfile,
    deleteAccount,
} from "./organization.controller.js";

const router = express.Router();

router.use(protect);

router.get("/profile", getProfile);

router.put("/profile", updateProfile);

router.delete("/profile", deleteAccount);

export default router;