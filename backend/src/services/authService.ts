import bcrypt from 'bcrypt';
import { env } from '../config/env';
import { RefreshToken } from '../models/RefreshToken';
import { User, type UserRole } from '../models/User';
import { generateRandomToken, hashSha256 } from '../utils/crypto';
import { createAccessToken } from './tokenService';

export type PublicUser = {
  _id: string;
  email: string;
  name: string;
  role: UserRole;
};

function sanitizeUser(user: any): PublicUser {
  return {
    _id: String(user._id),
    email: user.email,
    name: user.name ?? '',
    role: user.role
  };
}

export async function signupLocal(input: {
  email: string;
  password: string;
  name?: string;
  rememberMe?: boolean;
}) {
  const email = input.email.toLowerCase().trim();

  const existing = await User.findOne({ email }).exec();
  if (existing) return { error: 'EMAIL_IN_USE' as const };

  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await User.create({
    email,
    passwordHash,
    name: input.name ?? '',
    role: 'user'
  });

  const tokens = await issueTokensForUser(user, Boolean(input.rememberMe));
  return { user: sanitizeUser(user), ...tokens };
}

export async function loginLocal(input: {
  email: string;
  password: string;
  rememberMe?: boolean;
}) {
  const email = input.email.toLowerCase().trim();
  const user = await User.findOne({ email }).exec();
  if (!user || !user.passwordHash) return { error: 'INVALID_CREDENTIALS' as const };

  const ok = await bcrypt.compare(input.password, user.passwordHash);
  if (!ok) return { error: 'INVALID_CREDENTIALS' as const };

  const tokens = await issueTokensForUser(user, Boolean(input.rememberMe));
  return { user: sanitizeUser(user), ...tokens };
}

export async function issueTokensForUser(user: any, rememberMe: boolean) {
  const refreshTtlDays = rememberMe
    ? env.REFRESH_TOKEN_TTL_DAYS_REMEMBER_ME
    : env.REFRESH_TOKEN_TTL_DAYS;
  const expiresAt = new Date(Date.now() + refreshTtlDays * 24 * 60 * 60 * 1000);

  const refreshToken = generateRandomToken(48);
  const tokenHash = hashSha256(refreshToken);

  await RefreshToken.create({
    userId: user._id,
    tokenHash,
    expiresAt,
    revokedAt: null,
    rememberMe,
    replacedByTokenHash: null
  });

  const accessToken = createAccessToken({
    _id: user._id,
    email: user.email,
    role: user.role
  });

  return { accessToken, refreshToken, expiresAt };
}

export async function logoutWithRefreshToken(plainRefreshToken: string | null) {
  if (!plainRefreshToken) return;
  const tokenHash = hashSha256(plainRefreshToken);
  await RefreshToken.updateOne(
    { tokenHash, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  ).exec();
}

export async function refreshFromRefreshToken(plainRefreshToken: string) {
  const tokenHash = hashSha256(plainRefreshToken);
  const record = await RefreshToken.findOne({
    tokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() }
  }).exec();

  if (!record) return { error: 'INVALID_REFRESH_TOKEN' as const };

  const user = await User.findById(record.userId).exec();
  if (!user) return { error: 'INVALID_REFRESH_TOKEN' as const };

  const rememberMe = Boolean(record.rememberMe);
  const { accessToken, refreshToken, expiresAt } = await issueTokensForUser(
    user,
    rememberMe
  );

  const newTokenHash = hashSha256(refreshToken);

  record.revokedAt = new Date();
  record.replacedByTokenHash = newTokenHash;
  await record.save();

  return { user: sanitizeUser(user), accessToken, refreshToken, expiresAt };
}

export async function getMe(accessUserId: string) {
  const user = await User.findById(accessUserId).exec();
  if (!user) return null;
  return sanitizeUser(user);
}

