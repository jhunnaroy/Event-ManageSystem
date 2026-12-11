import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import path from "path";

import authRoutes from "./modules/auth/auth.routes.js";
import organizationRoutes from "./modules/organizations/organization.routes.js";
import eventRoutes from "./modules/events/event.routes.js";
import landingPageRoutes from "./modules/landingpage/landingPage.routes.js";
import registrationFormRoutes from "./modules/registration-form/registrationForm.routes.js";
import ticketRoutes from "./modules/tickets/ticket.routes.js";
import registrationRoutes from "./modules/registrations/registration.routes.js";
import adminRoutes from "./modules/admin/admin.routes.js";
import  dashboard  from "./modules/dashboard/dashboard.routes.js";

const app = express();

// Security middleware
app.use(
    helmet({
        crossOriginResourcePolicy: {
            policy: "cross-origin",
        },
    })
);

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());
//app.use("/uploads", express.static("uploads"));
app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"))
);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/landing-pages", landingPageRoutes);
app.use("/api/registration-forms", registrationFormRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/dashboard", dashboard);
// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Event Management API is running",
    });
});

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

export default app;