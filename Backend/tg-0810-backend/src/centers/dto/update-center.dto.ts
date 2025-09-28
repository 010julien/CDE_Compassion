import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class UpdateCenterDto {
  @IsOptional()
  @IsString({ message: 'Le nom doit être une chaîne de caractères' })
  @MinLength(2, { message: 'Le nom doit contenir au moins 2 caractères' })
  name?: string;

  @IsOptional()
  @IsString({ message: 'La ville doit être une chaîne de caractères' })
  @MinLength(2, { message: 'La ville doit contenir au moins 2 caractères' })
  city?: string;

  @IsOptional()
  @IsString({ message: 'L\'adresse doit être une chaîne de caractères' })
  @MinLength(5, { message: 'L\'adresse doit contenir au moins 5 caractères' })
  address?: string;

  @IsOptional()
  @IsString({ message: 'Le téléphone doit être une chaîne de caractères' })
  phone?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Email invalide' })
  email?: string;
}
