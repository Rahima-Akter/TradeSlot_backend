export type MessageSender = "CUSTOMER" | "TRADER" | "SYSTEM";

export interface CreateMessageInput {
  conversationId: string;
  sender: MessageSender;
  content: string;
  externalId?: string;
}

export interface MessageResponse {
  id: string;
  conversationId: string;
  sender: MessageSender;
  content: string;
  externalId: string | null;
  createdAt: Date;
  updatedAt: Date;
}