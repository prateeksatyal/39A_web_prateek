import express from "express";
import studentRoutes from "./src/routes/studentRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import path from "node:path";
import { UPLOAD_ROOT } from "./src/config/path.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import cors from "cors";
import { protect } from "./src/middleware/authMiddleware.js";
import courseRoutes from "./src/routes/courseRoutes.js";

// 1. Initialize Express
const app = express();
const PORT = 8000;

// 2. Middlewares
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
);

app.use(cookieParser());
app.use(express.json());
app.use(logger);
app.use("/uploads/avatar", express.static(path.join(UPLOAD_ROOT, "avatars"), {maxAge:"70"}),
);

// 3. HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "server is healthy"
    });
});

// 4. ROUTES
app.use("/api/students", protect, studentRoutes);
app.use("/api/auth", authRoutes);
app.use("api/profile", protect, profileRoutes);
app.use("/api/courses", protect, courseRoutes);
// 5. ABOUT
app.get("/api/about", (req, res) => {
    res.json({
        project: "class",
        version: "1.0.1"
    });
});

// 6. ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

// 7. START SERVER
async function start() {
    try {
        await initDb();

        app.listen(PORT, () => {
            console.log(`Server started on ${PORT}`);
        });

    } catch (error) {
        console.error("Could not start the server", error.message);
    }
}

start();