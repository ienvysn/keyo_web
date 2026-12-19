import { Role } from '../users/entity/role.enum.js';

export interface AuthUser {
  id: string;
  business_id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export interface JwtPayload {
  sub: string;
  email: string;
  business_id: string;
  role: Role;
}
