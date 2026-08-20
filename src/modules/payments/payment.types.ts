export type PaymentStatus = "PENDING" | "PROCESSING" | "PAID" | "FAILED" | "REFUNDED";

export interface CreatePaymentInput {
  bookingId: string;
}

export interface PaymentResponse {
  id: string;
  bookingId: string;
  customerId: string;
  traderId: string;
  amount: string;
  currency: string;
  status: PaymentStatus;
  stripePaymentIntentId: string | null;
  applicationFeeAmount: string | null;
  createdAt: Date;
  updatedAt: Date;
}