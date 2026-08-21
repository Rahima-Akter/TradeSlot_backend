import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { paymentService } from "./payment.service";
import { env } from "../../config/env";
import { logger } from "../../lib/logger";
import { stripe } from "../../lib/stripe";

const getPaymentById = catchAsync(async (req: Request, res: Response) => {
  const payment = await paymentService.getPaymentById(req.params.id as string);

  if (!payment) {
    res.status(404).json({
      success: false,
      message: "Payment not found",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Payment retrieved successfully",
    data: payment,
  });
});

const getPaymentByBooking = catchAsync(async (req: Request, res: Response) => {
  const payment = await paymentService.getPaymentByBooking(req.params.bookingId as string);

  if (!payment) {
    res.status(404).json({
      success: false,
      message: "Payment not found for this booking",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Payment retrieved successfully",
    data: payment,
  });
});

const createPayment = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const { bookingId } = req.body;

  const result = await paymentService.createPayment(user.id, { bookingId });

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Payment created successfully",
    data: result,
  });
});

const handleWebhook = catchAsync(async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      env.STRIPE_WEBHOOK_SECRET as string,
    );
  } catch (error) {
    logger.error("Webhook signature verification failed", {
      error: error instanceof Error ? error.message : "Unknown error",
    });
    res.status(400).json({
      success: false,
      message: "Invalid webhook signature",
      data: null,
      meta: null,
    });
    return;
  }

  // Handle the event
  await paymentService.handleStripeWebhook(event);

  res.json({
    success: true,
    message: "Webhook processed successfully",
    data: null,
    meta: null,
  });
});

export const paymentController = {
  getPaymentById,
  getPaymentByBooking,
  createPayment,
  handleWebhook,
};