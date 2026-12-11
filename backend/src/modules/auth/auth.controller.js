import {
    registerOrganization,
    loginOrganization,
} from "./auth.service.js";

// Cookie options
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

// Register Controller
export const register = async (req, res) => {
    try {
        const result = await registerOrganization(req.body);

        res.cookie("token", result.token, cookieOptions);

        return res.status(201).json({
            success: true,
            message: "Organization registered successfully",
            data: result.organization,
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// Login Controller
export const login = async (req, res) => {
    try {
        const result = await loginOrganization(req.body);

        res.cookie("token", result.token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: result.organization,
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

// Logout Controller
export const logout = (req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};