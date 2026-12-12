import { Request } from 'express';

export interface AuthUser {
  discordId: string;
  username: string;
}

export interface AuthenticatedRequest<Params = Request['params']> extends Request<Params> {
  user: AuthUser;
}
