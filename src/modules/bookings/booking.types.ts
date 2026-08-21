export type BookingStatus = "REQUESTED" | "OFFERED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface CreateBookingInput {
  conversationId: string;
  requestedTime: Date;
  durationMinutes: number;
  jobAmount: number;
  jobDescription: string;
  travelBufferMinutes?: number;
  currency?: string;
}

export interface OfferTimeInput {
  offeredTime: Date;
}

export interface BookingResponse {
  id: string;
  conversationId: string;
  customerId: string;
  traderId: string;
  status: BookingStatus;
  requestedTime: Date;
  offeredTime: Date | null;
  confirmedTime: Date | null;
  durationMinutes: number;
  travelBufferMinutes: number;
  jobAmount: string;
  currency: string;
  jobDescription: string;
  createdAt: Date;
  updatedAt: Date;
  payment?: {
    id: string;
    status: string;
    amount: string;
  } | null;
}