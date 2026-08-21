export type TradeType =
  | "PLUMBER"
  | "ELECTRICIAN"
  | "CARPENTER"
  | "PAINTER"
  | "CLEANER"
  | "GARDENER"
  | "HANDYMAN"
  | "ROOFER"
  | "TILER"
  | "PLASTERER"
  | "BRICKLAYER"
  | "LOCKSMITH"
  | "FLOORING_SPECIALIST"
  | "FENCER"
  | "HVAC_TECHNICIAN"
  | "APPLIANCE_REPAIR"
  | "WINDOW_INSTALLER"
  | "PEST_CONTROL"
  | "OTHER";

export interface CreateTraderInput {
  tradeType: TradeType;
  customTrade?: string;
  description?: string;
  stripeConnectAccountId?: string;
}

export interface UpdateTraderInput {
  tradeType?: TradeType;
  customTrade?: string;
  description?: string;
  stripeConnectAccountId?: string;
}

export interface TraderResponse {
  id: string;
  userId: string;
  tradeType: TradeType;
  customTrade: string | null;
  description: string | null;
  stripeConnectAccountId: string | null;
  createdAt: Date;
  updatedAt: Date;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}