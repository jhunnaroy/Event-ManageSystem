import { getDashboardStats } from "./dashboard.service.js";

import asyncHandler from "../../utils/asyncHandler.js";

// Get Dashboard
export const getDashboard = asyncHandler(async (req, res) => {

    const dashboard = await getDashboardStats(
        req.organization.organizationId
    );

    return res.status(200).json({
        success: true,
        message: "Dashboard data fetched successfully",
        data: dashboard,
    });
});