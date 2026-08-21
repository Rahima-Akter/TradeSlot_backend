import { z } from "zod";

const tradeTypes = [
  "PLUMBER",
  "ELECTRICIAN",
  "CARPENTER",
  "PAINTER",
  "CLEANER",
  "GARDENER",
  "HANDYMAN",
  "ROOFER",
  "TILER",
  "PLASTERER",
  "BRICKLAYER",
  "LOCKSMITH",
  "FLOORING_SPECIALIST",
  "FENCER",
  "HVAC_TECHNICIAN",
  "APPLIANCE_REPAIR",
  "WINDOW_INSTALLER",
  "PEST_CONTROL",
  "OTHER",
] as const;

export const createTraderSchema = z.object({
  tradeType: z.enum(tradeTypes),
  customTrade: z.string().optional(),
  description: z.string().optional(),
  stripeConnectAccountId: z.string().optional(),
});

export const updateTraderSchema = z.object({
  tradeType: z.enum(tradeTypes).optional(),
  customTrade: z.string().optional(),
  description: z.string().optional(),
  stripeConnectAccountId: z.string().optional(),
});