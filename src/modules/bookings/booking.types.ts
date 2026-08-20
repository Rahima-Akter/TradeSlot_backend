export type BookingStatus = "REQUESTED" | "OFFERED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface CreateBookingInput {
  conversationId: string;
  requestedTime: Date;
  durationMinutes: number;
  jobDescription: string;
  travelBufferMinutes?: number;
  bookingFee?: number;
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
  bookingFee: string; // Decimal comes as string in JSON
  currency: string;
  jobDescription: string;
  createdAt: Date;
  updatedAt: Date;
}