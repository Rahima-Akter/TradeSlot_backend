import rateLimit from "express-rate-limit";

// General API rate limiter
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100,
  message: {
    success: false,
    message: "Too many requests, please try again later",
    data: null,
    meta: null,
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Stricter rate limiter for authentication endpoints
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // 5 requests per windowMs
  message: {
    success: false,
    message: "Too many authentication attempts, please try again later",
    data: null,
    meta: null,
  },
  standardHeaders: true,
  legacyHeaders: false,
});