import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { messageService } from "./messages.service";
import { createMessageSchema } from "./messages.validation";

const getMessagesByConversation = catchAsync(
  async (req: Request, res: Response) => {
    const messages = await messageService.getMessagesByConversation(
      req.params.conversationId as string,
    );

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Messages retrieved successfully",
      data: messages,
    });
  },
);

const createMessage = catchAsync(async (req: Request, res: Response) => {
  const validatedData = createMessageSchema.parse(req.body);

  const message = await messageService.createMessage(validatedData);

  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Message sent successfully",
    data: message,
  });
});

export const messageController = {
  getMessagesByConversation,
  createMessage,
};