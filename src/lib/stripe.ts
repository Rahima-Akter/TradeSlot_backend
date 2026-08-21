import Stripe from "stripe";
import { env } from "../config/env";

export const stripe = new Stripe(env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2026-07-29.dahlia",
});