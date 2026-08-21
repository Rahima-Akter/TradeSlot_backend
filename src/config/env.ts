import "dotenv/config";
import { z } from "zod";

// environment variables schema
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().default("5000"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  BETTER_AUTH_SECRET: z.string().min(1, "BETTER_AUTH_SECRET is required"),
  BACKEND_URL: z.string().min(1, "BACKEND_URL is required"),
  BETTER_AUTH_URL: z.string().min(1, "BETTER_AUTH_URL is required"),
  CORS_ORIGIN: z.string().default("http://localhost:5000"),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  WHATSAPP_TOKEN: z.string().optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
});

// Parse and validate environment variables
const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables:", parsedEnv.error.flatten().fieldErrors);
  process.exit(1);
}

// Export validated environment variables
export const env = {
  NODE_ENV: parsedEnv.data.NODE_ENV,
  PORT: parseInt(parsedEnv.data.PORT),
  DATABASE_URL: parsedEnv.data.DATABASE_URL,
  BETTER_AUTH_SECRET: parsedEnv.data.BETTER_AUTH_SECRET,
  BACKEND_URL: parsedEnv.data.BACKEND_URL,
  BETTER_AUTH_URL: parsedEnv.data.BETTER_AUTH_URL,
  CORS_ORIGIN: parsedEnv.data.CORS_ORIGIN,
  STRIPE_SECRET_KEY: parsedEnv.data.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: parsedEnv.data.STRIPE_WEBHOOK_SECRET,
  WHATSAPP_TOKEN: parsedEnv.data.WHATSAPP_TOKEN,
  WHATSAPP_PHONE_NUMBER_ID: parsedEnv.data.WHATSAPP_PHONE_NUMBER_ID,
} as const;