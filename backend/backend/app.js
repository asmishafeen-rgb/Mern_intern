import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./routes/studentRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: ["http://localhost:5173", "http://localhost:5174"],
        credentials: true
    })
);

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());



// Student API routes
app.use("/api/students", studentRouter);

// AI API routes
app.use("/api/ai", aiRouter);

// Student API test route
app.get("/api/student", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student API routes are working"
    });
});
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running successfully",
        status: "OK"
    });
});

// Error handling middleware
app.use(errorHandler);

// Export application
export default app;