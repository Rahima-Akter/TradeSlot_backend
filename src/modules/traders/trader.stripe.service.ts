import { prisma } from "../../lib/prisma";
import { stripe } from "../../lib/stripe";
import { env } from "../../config/env";

const createStripeConnectAccount = async (traderId: string) => {
  const trader = await prisma.trader.findUnique({
    where: { id: traderId },
    include: {
      user: {
        select: {
          email: true,
        },
      },
    },
  });

  if (!trader) {
    throw new Error("Trader not found");
  }

  if (trader.stripeConnectAccountId) {
    throw new Error("Trader already has a Stripe Connect account");
  }

  // Create Stripe Connect Express account
  const account = await stripe.accounts.create({
    type: "express",
    email: trader.user.email,
    metadata: {
      traderId: trader.id,
    },
  });

  // Save Stripe Connect account ID to trader
  await prisma.trader.update({
    where: { id: traderId },
    data: {
      stripeConnectAccountId: account.id,
    },
  });

  return account;
};

const createOnboardingLink = async (traderId: string) => {
  const trader = await prisma.trader.findUnique({
    where: { id: traderId },
  });

  if (!trader) {
    throw new Error("Trader not found");
  }

  if (!trader.stripeConnectAccountId) {
    throw new Error("Trader does not have a Stripe Connect account");
  }

  // Create onboarding link for trader to complete setup
  const onboardingLink = await stripe.accountLinks.create({
    account: trader.stripeConnectAccountId,
    refresh_url: `${env.BACKEND_URL}/api/v1/traders/stripe/refresh`,
    return_url: `${env.BACKEND_URL}/api/v1/traders/stripe/complete`,
    type: "account_onboarding",
  });

  return onboardingLink;
};

const getStripeConnectAccountStatus = async (traderId: string) => {
  const trader = await prisma.trader.findUnique({
    where: { id: traderId },
  });

  if (!trader) {
    throw new Error("Trader not found");
  }

  if (!trader.stripeConnectAccountId) {
    throw new Error("Trader does not have a Stripe Connect account");
  }

  // Retrieve Stripe account status
  const account = await stripe.accounts.retrieve(trader.stripeConnectAccountId);

  return {
    accountId: account.id,
    chargesEnabled: account.charges_enabled,
    payoutsEnabled: account.payouts_enabled,
    detailsSubmitted: account.details_submitted,
  };
};

export const traderStripeService = {
  createStripeConnectAccount,
  createOnboardingLink,
  getStripeConnectAccountStatus,
};