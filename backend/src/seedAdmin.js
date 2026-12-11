import dns from "node:dns";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "./config/database.js";
import Admin from "./modules/admin/admin.model.js";

// Configure DNS
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Load environment variables
dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const email = "admin@example.com";
        const password = "Admin@12345";

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const admin = await Admin.create({
            name: "Super Admin",
            email,
            password: hashedPassword,
            role: "superadmin",
            isActive: true,
        });

        console.log("Admin created successfully!");
        console.log("Admin ID:", admin._id);
        console.log("Email:", email);
        console.log("Password:", password);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();