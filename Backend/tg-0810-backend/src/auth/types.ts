export enum Role {
  ADMIN = 'ADMIN',
  CENTER_MANAGER = 'CENTER_MANAGER',
  VOLUNTEER = 'VOLUNTEER',
  DONOR = 'DONOR',
  PARTNER = 'PARTNER',
}

export interface UserPayload {
  sub: number;
  email: string;
  role: Role;
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: Role;
}
