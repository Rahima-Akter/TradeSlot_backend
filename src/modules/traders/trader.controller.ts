import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { traderService } from "./trader.service";
import { traderStripeService } from "./trader.stripe.service";
import { createTraderSchema, updateTraderSchema } from "./trader.validation";

const getAllTraders = catchAsync(async (req: Request, res: Response) => {
  const traders = await traderService.getAllTraders();

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Traders retrieved successfully",
    data: traders,
  });
});

const getTraderById = catchAsync(async (req: Request, res: Response) => {
  const trader = await traderService.getTraderById(req.params.id as string);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader not found",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Trader retrieved successfully",
    data: trader,
  });
});

const getCurrentTrader = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Trader profile retrieved successfully",
    data: trader,
  });
});

const createTrader = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const validatedData = createTraderSchema.parse(req.body);

  const existingTrader = await traderService.getTraderByUserId(user.id);

  if (existingTrader) {
    res.status(400).json({
      success: false,
      message: "Trader profile already exists",
      data: null,
      meta: null,
    });
    return;
  }

  const trader = await traderService.createTrader(user.id, validatedData);

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Trader profile created successfully",
    data: trader,
  });
});

const updateCurrentTrader = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const validatedData = updateTraderSchema.parse(req.body);

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  const updatedTrader = await traderService.updateTrader(trader.id, validatedData);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Trader profile updated successfully",
    data: updatedTrader,
  });
});

const deleteCurrentTrader = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  await traderService.deleteTrader(trader.id);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Trader profile deleted successfully",
  });
});

// Stripe Connect endpoints
const createStripeConnectAccount = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  const account = await traderStripeService.createStripeConnectAccount(trader.id);

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Stripe Connect account created successfully",
    data: account,
  });
});

const createStripeOnboardingLink = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  const onboardingLink = await traderStripeService.createOnboardingLink(trader.id);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Stripe onboarding link created successfully",
    data: onboardingLink,
  });
});

const getStripeConnectStatus = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const trader = await traderService.getTraderByUserId(user.id);

  if (!trader) {
    res.status(404).json({
      success: false,
      message: "Trader profile not found",
      data: null,
      meta: null,
    });
    return;
  }

  const status = await traderStripeService.getStripeConnectAccountStatus(trader.id);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Stripe Connect status retrieved successfully",
    data: status,
  });
});

export const traderController = {
  getAllTraders,
  getTraderById,
  getCurrentTrader,
  createTrader,
  updateCurrentTrader,
  deleteCurrentTrader,
  createStripeConnectAccount,
  createStripeOnboardingLink,
  getStripeConnectStatus,
};