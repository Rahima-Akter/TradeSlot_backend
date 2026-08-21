import { prisma } from "../../lib/prisma";
import { CreateBookingInput } from "./booking.types";

const getAllBookings = async (userId: string, role: string) => {
  const where = role === "TRADER"
    ? { trader: { userId } }
    : { customerId: userId };

  const bookings = await prisma.booking.findMany({
    where,
    include: {
      conversation: true,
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
      payment: {
        select: {
          id: true,
          status: true,
          amount: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return bookings;
};

const getBookingById = async (id: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      conversation: true,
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
      payment: {
        select: {
          id: true,
          status: true,
          amount: true,
        },
      },
    },
  });

  return booking;
};

const createBooking = async (customerId: string, data: CreateBookingInput) => {
  // Get conversation to find trader ID
  const conversation = await prisma.conversation.findUnique({
    where: { id: data.conversationId },
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  // Check if customer is part of this conversation
  if (conversation.customerId !== customerId) {
    throw new Error("You can only create bookings for your own conversations");
  }

  const booking = await prisma.booking.create({
    data: {
      conversationId: data.conversationId,
      customerId,
      traderId: conversation.traderId,
      requestedTime: data.requestedTime,
      durationMinutes: data.durationMinutes,
      jobAmount: data.jobAmount,
      jobDescription: data.jobDescription,
      travelBufferMinutes: data.travelBufferMinutes,
      currency: data.currency,
    },
    include: {
      conversation: true,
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

  return booking;
};

const offerTime = async (id: string, offeredTime: Date) => {
  const booking = await prisma.booking.update({
    where: { id },
    data: {
      offeredTime,
      status: "OFFERED",
    },
  });

  return booking;
};

const confirmBooking = async (id: string) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  // Use offered time if available, otherwise use requested time
  const confirmedTime = booking.offeredTime || booking.requestedTime;

  const updatedBooking = await prisma.booking.update({
    where: { id },
    data: {
      confirmedTime,
      status: "CONFIRMED",
    },
  });

  return updatedBooking;
};

const completeBooking = async (id: string) => {
  const booking = await prisma.booking.update({
    where: { id },
    data: {
      status: "COMPLETED",
    },
  });

  return booking;
};

const cancelBooking = async (id: string) => {
  const booking = await prisma.booking.update({
    where: { id },
    data: {
      status: "CANCELLED",
    },
  });

  return booking;
};

export const bookingService = {
  getAllBookings,
  getBookingById,
  createBooking,
  offerTime,
  confirmBooking,
  completeBooking,
  cancelBooking,
};