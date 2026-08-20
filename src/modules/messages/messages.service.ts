import { prisma } from "../../lib/prisma";
import { CreateMessageInput } from "./messages.types";

const getMessagesByConversation = async (conversationId: string) => {
  const messages = await prisma.message.findMany({
    where: { conversationId },
    orderBy: {
      createdAt: "asc",
    },
  });

  return messages;
};

const createMessage = async (data: CreateMessageInput) => {
  const message = await prisma.message.create({
    data: {
      conversationId: data.conversationId,
      sender: data.sender,
      content: data.content,
      externalId: data.externalId,
    },
  });

  return message;
};

export const messageService = {
  getMessagesByConversation,
  createMessage,
};