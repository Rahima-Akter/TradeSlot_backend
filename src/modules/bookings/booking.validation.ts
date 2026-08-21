import { z } from "zod";

export const createBookingSchema = z.object({
  conversationId: z.string().min(1, "Conversation ID is required"),
  requestedTime: z.coerce.date(),
  durationMinutes: z.number().int().positive("Duration must be positive"),
  jobAmount: z.number().positive("Job amount must be positive"),
  jobDescription: z.string().min(1, "Job description is required"),
  travelBufferMinutes: z.number().int().min(0).optional(),
  currency: z.string().length(3, "Currency must be 3 characters").optional(),
});

export const offerTimeSchema = z.object({
  offeredTime: z.coerce.date(),
});