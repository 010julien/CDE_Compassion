import { IsNumber, IsObject, IsString, IsOptional } from 'class-validator';

export class ProcessPaymentDto {
  @IsNumber({}, { message: 'L\'ID de la donation doit être un nombre' })
  donationId: number;

  @IsObject({ message: 'Les données de paiement doivent être un objet' })
  paymentData: any;
}

export class TMonePaymentDto {
  @IsString({ message: 'Le numéro de téléphone doit être une chaîne de caractères' })
  phoneNumber: string;

  @IsOptional()
  @IsString({ message: 'L\'OTP doit être une chaîne de caractères' })
  otp?: string;
}

export class FloozPaymentDto {
  @IsString({ message: 'Le numéro de téléphone doit être une chaîne de caractères' })
  phoneNumber: string;

  @IsOptional()
  @IsString({ message: 'Le PIN doit être une chaîne de caractères' })
  pin?: string;
}

export class StripePaymentDto {
  @IsString({ message: 'L\'ID de la méthode de paiement doit être une chaîne de caractères' })
  paymentMethodId: string;

  @IsOptional()
  @IsString({ message: 'Le token de confirmation doit être une chaîne de caractères' })
  confirmationToken?: string;
}

export class PayPalPaymentDto {
  @IsString({ message: 'L\'ID de la commande doit être une chaîne de caractères' })
  orderId: string;

  @IsOptional()
  @IsString({ message: 'L\'ID du payeur doit être une chaîne de caractères' })
  payerId?: string;
}
