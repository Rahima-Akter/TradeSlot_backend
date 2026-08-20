import { prisma } from "../../lib/prisma";
import { stripe } from "../../lib/stripe";
import { env } from "../../config/env";
import { CreatePaymentInput } from "./payment.types";

const getPaymentById = async (id: string) => {
  const payment = await prisma.payment.findUnique({
    where: { id },
    include: {
      booking: true,
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      trader: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  return payment;
};

const getPaymentByBooking = async (bookingId: string) => {
  const payment = await prisma.payment.findUnique({
    where: { bookingId },
    include: {
      booking: true,
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      trader: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  return payment;
};

const createPayment = async (customerId: string, data: CreatePaymentInput) => {
  // Get booking details
  const booking = await prisma.booking.findUnique({
    where: { id: data.bookingId },
    include: {
      trader: {
        include: {
          user: true,
        },
      },
    },
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (booking.customerId !== customerId) {
    throw new Error("You can only pay for your own bookings");
  }

  // Check if payment already exists for this booking
  const existingPayment = await prisma.payment.findUnique({
    where: { bookingId: data.bookingId },
  });

  if (existingPayment) {
    throw new Error("Payment already exists for this booking");
  }

  // Calculate application fee (platform fee)
  const bookingFee = Number(booking.bookingFee);
  const applicationFee = (bookingFee * env.PLATFORM_APPLICATION_FEE_PERCENT) / 100;

  // Create Stripe PaymentIntent
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(bookingFee * 100), // Convert to cents
    currency: booking.currency.toLowerCase(),
    metadata: {
      bookingId: booking.id,
      customerId: customerId,
      traderId: booking.traderId,
    },
    application_fee_amount: Math.round(applicationFee * 100), // Platform fee in cents
    transfer_data: {
      destination: booking.trader.userId, // This would be the Stripe Connect account ID
    },
  });

  // Create payment record in database
  const payment = await prisma.payment.create({
    data: {
      bookingId: booking.id,
      customerId: customerId,
      traderId: booking.traderId,
      amount: booking.bookingFee,
      currency: booking.currency,
      status: "PENDING",
      stripePaymentIntentId: paymentIntent.id,
      applicationFeeAmount: applicationFee,
    },
    include: {
      booking: true,
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      trader: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  return {
    payment,
    clientSecret: paymentIntent.client_secret,
  };
};

const confirmPayment = async (paymentIntentId: string) => {
  // Retrieve payment intent from Stripe
  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

  if (paymentIntent.status === "succeeded") {
    // Update payment status in database
    const payment = await prisma.payment.update({
      where: { stripePaymentIntentId: paymentIntentId },
      data: {
        status: "PAID",
      },
    });

    return payment;
  }

  throw new Error("Payment not successful");
};

const handleStripeWebhook = async (event: any) => {
  // Stripe webhooks can be delivered more than once,
  // so this operation must be idempotent.
  switch (event.type) {
    case "payment_intent.succeeded":
      await confirmPayment(event.data.object.id);
      break;
    case "payment_intent.payment_failed":
      // Update payment status to failed
      await prisma.payment.update({
        where: { stripePaymentIntentId: event.data.object.id },
        data: {
          status: "FAILED",
        },
      });
      break;
    default:
      console.log(`Unhandled event type: ${event.type}`);
  }
};

export const paymentService = {
  getPaymentById,
  getPaymentByBooking,
  createPayment,
  confirmPayment,
  handleStripeWebhook,
};