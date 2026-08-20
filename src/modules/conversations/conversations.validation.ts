import { z } from "zod";

export const createConversationSchema = z.object({
  traderId: z.string().min(1, "Trader ID is required"),
  channel: z.enum(["WEB_CHAT", "WHATSAPP"]),
  externalId: z.string().optional(),
});