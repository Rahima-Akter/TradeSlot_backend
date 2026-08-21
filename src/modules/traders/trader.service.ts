import { prisma } from "../../lib/prisma";
import { CreateTraderInput, UpdateTraderInput } from "./trader.types";

const getAllTraders = async () => {
  const traders = await prisma.trader.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return traders;
};

const getTraderById = async (id: string) => {
  const trader = await prisma.trader.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return trader;
};

const getTraderByUserId = async (userId: string) => {
  const trader = await prisma.trader.findUnique({
    where: { userId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return trader;
};

const createTrader = async (userId: string, data: CreateTraderInput) => {
  const trader = await prisma.trader.create({
    data: {
      userId,
      ...data,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return trader;
};

const updateTrader = async (id: string, data: UpdateTraderInput) => {
  const trader = await prisma.trader.update({
    where: { id },
    data,
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return trader;
};

const deleteTrader = async (id: string) => {
  await prisma.trader.delete({
    where: { id },
  });
};

export const traderService = {
  getAllTraders,
  getTraderById,
  getTraderByUserId,
  createTrader,
  updateTrader,
  deleteTrader,
};