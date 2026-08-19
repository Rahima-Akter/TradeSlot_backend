import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { logger } from "../lib/logger";

export const globalErrorHandler: ErrorRequestHandler = (
  error,
  req,
  res,
  next,
) => {
  // Log the error for debugging
  logger.error("Error occurred", {
    path: req.path,
    method: req.method,
    error: error.message,
  });

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation error",
      data: null,
      meta: null,
      errors: error.issues.map((err: any) => ({
        path: err.path.join("."),
        message: err.message,
      })),
    });
    return;
  }

  // custom errors
  if (error instanceof Error) {
    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
      meta: null,
    });
    return;
  }

  // Default error response
  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal server error";

  res.status(statusCode).json({
    success: false,
    message: message,
    data: null,
    meta: null,
  });
};
