import { prisma } from "../../lib/prisma";
import { CreateConversationInput } from "./conversations.types";

const getAllConversations = async (userId: string, role: string) => {
  const where = role === "TRADER" 
    ? { trader: { userId } }
    : { customerId: userId };

  const conversations = await prisma.conversation.findMany({
    where,
    include: {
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
    orderBy: {
      updatedAt: "desc",
    },
  });

  return conversations;
};

const getConversationById = async (id: string) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id },
    include: {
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

  return conversation;
};

const createConversation = async (
  customerId: string,
  data: CreateConversationInput,
) => {
  const conversation = await prisma.conversation.create({
    data: {
      customerId,
      traderId: data.traderId,
      channel: data.channel,
      externalId: data.externalId,
    },
    include: {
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

  return conversation;
};

const closeConversation = async (id: string) => {
  const conversation = await prisma.conversation.update({
    where: { id },
    data: {
      status: "CLOSED",
    },
  });

  return conversation;
};

export const conversationService = {
  getAllConversations,
  getConversationById,
  createConversation,
  closeConversation,
};