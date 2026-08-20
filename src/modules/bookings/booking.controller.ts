import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { bookingService } from "./booking.service";
import { createBookingSchema, offerTimeSchema } from "./booking.validation";

const getAllBookings = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const bookings = await bookingService.getAllBookings(user.id, user.role);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Bookings retrieved successfully",
    data: bookings,
  });
});

const getBookingById = catchAsync(async (req: Request, res: Response) => {
  const booking = await bookingService.getBookingById(req.params.id as string);

  if (!booking) {
    res.status(404).json({
      success: false,
      message: "Booking not found",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Booking retrieved successfully",
    data: booking,
  });
});

const createBooking = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const validatedData = createBookingSchema.parse(req.body);

  const booking = await bookingService.createBooking(user.id, validatedData);

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Booking requested successfully",
    data: booking,
  });
});

const offerTime = catchAsync(async (req: Request, res: Response) => {
  const validatedData = offerTimeSchema.parse(req.body);

  const booking = await bookingService.offerTime(req.params.id as string, validatedData.offeredTime);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Time offered successfully",
    data: booking,
  });
});

const confirmBooking = catchAsync(async (req: Request, res: Response) => {
  const booking = await bookingService.confirmBooking(req.params.id as string);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Booking confirmed successfully",
    data: booking,
  });
});

const completeBooking = catchAsync(async (req: Request, res: Response) => {
  const booking = await bookingService.completeBooking(req.params.id as string);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Booking completed successfully",
    data: booking,
  });
});

const cancelBooking = catchAsync(async (req: Request, res: Response) => {
  const booking = await bookingService.cancelBooking(req.params.id as string);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Booking cancelled successfully",
    data: booking,
  });
});

export const bookingController = {
  getAllBookings,
  getBookingById,
  createBooking,
  offerTime,
  confirmBooking,
  completeBooking,
  cancelBooking,
};