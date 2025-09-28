import { IsEnum } from 'class-validator';
import { ProjectStatus } from '../types';

export class UpdateStatusDto {
  @IsEnum(ProjectStatus, { message: 'Statut invalide' })
  status: ProjectStatus;
}
