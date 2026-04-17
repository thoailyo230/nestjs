import { Role } from './role.enum';

export interface JwtPayload {
  sub: number;
  role?: Role;
}
