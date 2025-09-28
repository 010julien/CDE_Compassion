export enum PaymentMethod {
  T_MONEY = 'T_MONEY',
  FLOOZ = 'FLOOZ',
  STRIPE = 'STRIPE',
  PAYPAL = 'PAYPAL',
  BANK_TRANSFER = 'BANK_TRANSFER',
  CASH = 'CASH',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export interface CreateDonationDto {
  amount: number;
  currency?: string;
  donorId?: number;
  donorName?: string;
  donorEmail?: string;
  projectId?: number;
  centerId?: number;
  paymentMethod: PaymentMethod;
  message?: string;
  isAnonymous?: boolean;
}

export interface UpdateDonationDto {
  amount?: number;
  currency?: string;
  donorName?: string;
  donorEmail?: string;
  message?: string;
  isAnonymous?: boolean;
}

export interface ProcessPaymentDto {
  donationId: number;
  paymentData: any; // Données spécifiques au provider de paiement
}

// Types pour Mobile Money
export interface TMonePaymentData {
  phoneNumber: string;
  otp?: string;
}

export interface FloozPaymentData {
  phoneNumber: string;
  pin?: string;
}

// Types pour paiements internationaux
export interface StripePaymentData {
  paymentMethodId: string;
  confirmationToken?: string;
}

export interface PayPalPaymentData {
  orderId: string;
  payerId?: string;
}
