import express from "express";
import cors from "cors";
import helmet from "helmet";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.middleware";
import { apiRateLimiter } from "./middlewares/rate-limit.middleware";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import { apiRoutes } from "./routes";

const app = express();

// middlewares
app.use(helmet()); // Security headers
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apply rate limiting to all API routes
app.use("/api", apiRateLimiter);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
    data: {
      status: "ok",
      timestamp: new Date().toISOString(),
    },
    meta: null,
  });
});

// Better Auth routes
app.all("/api/auth/*", toNodeHandler(auth));
app.all("/api/auth", toNodeHandler(auth));

// All API routes
app.use("/api/v1", apiRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(globalErrorHandler);

export default app;
