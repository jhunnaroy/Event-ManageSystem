import express from "express";

import {
    register,
    login,
    logout,
} from "./auth.controller.js";

import validate from "../../middleware/validate.middleware.js";

import {
    registerSchema,
    loginSchema,
} from "../../validators/auth.validator.js";

const router = express.Router();

// Organization Registration
router.post(
    "/register",
    validate(registerSchema),
    register
);

// Organization Login
router.post(
    "/login",
    validate(loginSchema),
    login
);

// Organization Logout
router.post("/logout", logout);

export default router;