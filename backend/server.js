import express from "express";
import studentRoutes from "./src/routes/studentRoute.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notfound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import {ensureDatabase, testConnection} from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";

import { protect } from "./src/middleware/authMiddleware.js";

const app = express();

const PORT = 8000;

app.use(express.json());
app.use(cookieParser());

app.use(logger);
// MIDDLEWARE: LOG REQUESTS


// HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "server is healthy"
    });
});

// STUDENT ROUTES
// app.use("/api/students", studentRoutes);
app.use("/api/students", protect, studentRoutes);
app.use("/api/auth", authRoutes);

// ABOUT
app.get("/api/about", (req, res) => {
    res.json({
        project: "class",
        version: "1.0.1"
    });
});

app.use(notFound);
app.use(errorHandler);

// START SERVER
// app.listen(PORT, () => {
//     console.log(`Server started on ${PORT}`);
// });


async function start() {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Server started on ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting server:", error.message);
    }
}
start();


