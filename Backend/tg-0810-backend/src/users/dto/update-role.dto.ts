import { IsEnum } from 'class-validator';
import { Role } from '../../auth/types';

export class UpdateRoleDto {
  @IsEnum(Role, { message: 'Rôle invalide' })
  role: Role;
}
