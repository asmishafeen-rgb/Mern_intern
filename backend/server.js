import dns from "node:dns";
import dotenv from "dotenv";

dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

// DNS configuration
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Socket.IO configuration
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174",
            process.env.FRONTEND_URL
        ].filter(Boolean),
        credentials: true
    }
});

// Socket authentication
io.use(socketAuth);

// Socket connection
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    console.log("Authenticated user:", socket.user.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start HTTP server first
server.listen(PORT, "0.0.0.0", async () => {
    console.log(`Server running on port ${PORT}`);

    // Connect MongoDB after HTTP server starts
    try {
        await connectDB();
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
});