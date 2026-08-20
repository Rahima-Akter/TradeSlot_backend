import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { conversationService } from "./conversations.service";
import { createConversationSchema } from "./conversations.validation";

const getAllConversations = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const conversations = await conversationService.getAllConversations(
    user.id,
    user.role,
  );

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Conversations retrieved successfully",
    data: conversations,
  });
});

const getConversationById = catchAsync(async (req: Request, res: Response) => {
  const conversation = await conversationService.getConversationById(
    req.params.id as string,
  );

  if (!conversation) {
    res.status(404).json({
      success: false,
      message: "Conversation not found",
      data: null,
      meta: null,
    });
    return;
  }

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Conversation retrieved successfully",
    data: conversation,
  });
});

const createConversation = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const validatedData = createConversationSchema.parse(req.body);

  const conversation = await conversationService.createConversation(
    user.id,
    validatedData,
  );

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Conversation created successfully",
    data: conversation,
  });
});

const closeConversation = catchAsync(async (req: Request, res: Response) => {
  const conversation = await conversationService.closeConversation(
    req.params.id as string,
  );

  sendResponse(res, {
    httpStatusCode: 200,
    success: true,
    message: "Conversation closed successfully",
    data: conversation,
  });
});

export const conversationController = {
  getAllConversations,
  getConversationById,
  createConversation,
  closeConversation,
};