
import dns from "node:dns";

// Configure DNS before MongoDB connection
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5001;

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
