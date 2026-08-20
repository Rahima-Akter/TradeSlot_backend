import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authenticateUser } from "../../middlewares/auth.middleware";

const router = Router();

// All booking routes require authentication
router.use(authenticateUser);

router.get("/", bookingController.getAllBookings);
router.get("/:id", bookingController.getBookingById);
router.post("/", bookingController.createBooking);
router.patch("/:id/offer-time", bookingController.offerTime);
router.patch("/:id/confirm", bookingController.confirmBooking);
router.patch("/:id/complete", bookingController.completeBooking);
router.patch("/:id/cancel", bookingController.cancelBooking);

export const bookingRoutes = router;