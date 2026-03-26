import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import type { UserDoc } from '../models/User';

export function createAccessToken(user: Pick<UserDoc, '_id' | 'email' | 'role'>) {
  return jwt.sign(
    {
      sub: String(user._id),
      email: user.email,
      role: user.role
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: env.JWT_ACCESS_EXPIRES_IN,
      issuer: env.JWT_ISSUER
    }
  );
}

export type AccessTokenPayload = {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
};

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET, {
    issuer: env.JWT_ISSUER
  }) as AccessTokenPayload;
}

