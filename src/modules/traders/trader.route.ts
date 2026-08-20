import { Router } from "express";
import { traderController } from "./trader.controller";
import { authenticateUser } from "../../middlewares/auth.middleware";

const router = Router();

// Public routes
router.get("/", traderController.getAllTraders);
router.get("/:id", traderController.getTraderById);

// Protected routes
router.use(authenticateUser);
router.get("/me", traderController.getCurrentTrader);
router.post("/", traderController.createTrader);
router.patch("/me", traderController.updateCurrentTrader);
router.delete("/me", traderController.deleteCurrentTrader);

export const traderRoutes = router;