import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import scriptRoutes from "./routes/scriptRoutes.js";
import toolRoutes from "./routes/toolRoutes.js";

const app = express();

app.set("trust proxy", 1);

// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.frontendUrl.split(",").map((origin) => origin.trim()),
    credentials: true,
  }),
);

// Body parser
app.use(express.json({ limit: "1mb" }));

// Logger
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));

// Rate limiter
app.use("/api", apiLimiter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    name: "InstaScript AI",
    status: "ok",
  });
});

// MongoDB connection for API requests
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/scripts", scriptRoutes);
app.use("/api/tools", toolRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Local development server only
if (process.env.VERCEL !== "1") {
  app.listen(env.port, () => {
    console.log(`InstaScript AI API running on port ${env.port}`);
  });
}

export default app;
