import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { userService } from "./user.service";
import { updateUserSchema } from "./user.validation";

const getMe = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const userData = await userService.getUserById(user.id);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "User profile retrieved successfully",
    data: userData,
  });
});

const getUserById = catchAsync(async (req: Request, res: Response) => {
  const userData = await userService.getUserById(req.params.id as string);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "User retrieved successfully",
    data: userData,
  });
});

const updateMe = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const validatedData = updateUserSchema.parse(req.body);

  const updatedUser = await userService.updateUser(user.id, validatedData);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "User profile updated successfully",
    data: updatedUser,
  });
});

const deleteMe = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  await userService.deleteUser(user.id);

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "User account deleted successfully",
  });
});

export const userController = {
  getMe,
  getUserById,
  updateMe,
  deleteMe,
};