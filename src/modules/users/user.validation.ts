import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  image: z.string().url("Must be a valid URL").optional(),
});

export const getUserByIdSchema = z.object({
  id: z.string().min(1, "User ID is required"),
});