import { Router } from "express";
import { traderController } from "./trader.controller";
import { authenticateUser } from "../../middlewares/auth.middleware";

const router = Router();

// Public routes
router.get("/", traderController.getAllTraders);
router.get("/:id", traderController.getTraderById);

// Protected routes
router.use(authenticateUser);

// Stripe Connect routes (must be before /:id route)
router.get("/stripe/status", traderController.getStripeConnectStatus);
router.post("/stripe/connect", traderController.createStripeConnectAccount);
router.post("/stripe/onboarding", traderController.createStripeOnboardingLink);

// Trader profile routes
router.get("/me", traderController.getCurrentTrader);
router.post("/", traderController.createTrader);
router.patch("/me", traderController.updateCurrentTrader);
router.delete("/me", traderController.deleteCurrentTrader);

export const traderRoutes = router;