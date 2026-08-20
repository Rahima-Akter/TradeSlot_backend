import { z } from "zod";

export const createMessageSchema = z.object({
  conversationId: z.string().min(1, "Conversation ID is required"),
  sender: z.enum(["CUSTOMER", "TRADER", "SYSTEM"]),
  content: z.string().min(1, "Message content is required"),
  externalId: z.string().optional(),
});