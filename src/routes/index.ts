import { Router } from "express";
import { userRoutes } from "../modules/users/user.route";
import { traderRoutes } from "../modules/traders/trader.route";
import { conversationRoutes } from "../modules/conversations/conversations.route";
import { messageRoutes } from "../modules/messages/messages.route";
import { bookingRoutes } from "../modules/bookings/booking.route";
import { paymentRoutes } from "../modules/payments/payment.route";

const router = Router();

router.use("/users", userRoutes);
router.use("/traders", traderRoutes);
// router.use("/work-areas", workAreaRoutes);
router.use("/conversations", conversationRoutes);
router.use("/messages", messageRoutes);
router.use("/bookings", bookingRoutes);
router.use("/payments", paymentRoutes);
// router.use("/whatsapp", whatsappRoutes);

export const apiRoutes = router;