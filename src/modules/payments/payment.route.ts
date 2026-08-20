import { Router, raw } from "express";
import { paymentController } from "./payment.controller";
import { authenticateUser } from "../../middlewares/auth.middleware";

const router = Router();

// Stripe webhook needs raw body for signature verification
router.post(
  "/webhook",
  raw({ type: "application/json" }),
  paymentController.handleWebhook,
);

// Protected routes
router.use(authenticateUser);
router.get("/:id", paymentController.getPaymentById);
router.get("/booking/:bookingId", paymentController.getPaymentByBooking);
router.post("/", paymentController.createPayment);

export const paymentRoutes = router;