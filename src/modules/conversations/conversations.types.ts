export type ConversationStatus = "OPEN" | "CLOSED";
export type ConversationChannel = "WEB_CHAT" | "WHATSAPP";

export interface CreateConversationInput {
  traderId: string;
  channel: ConversationChannel;
  externalId?: string;
}

export interface ConversationResponse {
  id: string;
  customerId: string;
  traderId: string;
  channel: ConversationChannel;
  status: ConversationStatus;
  externalId: string | null;
  createdAt: Date;
  updatedAt: Date;
  customer?: {
    id: string;
    name: string;
    email: string;
  };
  trader?: {
    id: string;
    tradeType: string;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
}