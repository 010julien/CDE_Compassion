import { IsString, IsInt, IsOptional, IsEnum, MinLength } from 'class-validator';
import { ProjectStatus } from '../types';

export class UpdateProjectDto {
  @IsOptional()
  @IsString({ message: 'Le titre doit être une chaîne de caractères' })
  @MinLength(3, { message: 'Le titre doit contenir au moins 3 caractères' })
  title?: string;

  @IsOptional()
  @IsString({ message: 'La description doit être une chaîne de caractères' })
  @MinLength(10, { message: 'La description doit contenir au moins 10 caractères' })
  description?: string;

  @IsOptional()
  @IsInt({ message: 'L\'ID du centre doit être un nombre entier' })
  centerId?: number;

  @IsOptional()
  @IsEnum(ProjectStatus, { message: 'Statut invalide' })
  status?: ProjectStatus;
}
