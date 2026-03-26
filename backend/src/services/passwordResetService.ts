import bcrypt from 'bcrypt';
import { env } from '../config/env';
import { PasswordResetToken } from '../models/PasswordResetToken';
import { RefreshToken } from '../models/RefreshToken';
import { User } from '../models/User';
import { generateRandomToken, hashSha256 } from '../utils/crypto';
import { sendPasswordResetEmail } from './emailService';

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

export async function createPasswordResetRequest(email: string) {
  const user = await User.findOne({ email: email.toLowerCase().trim() }).exec();

  // Return generic behavior; caller should not leak whether user exists.
  if (!user) return;

  const plainToken = generateRandomToken(32);
  const tokenHash = hashSha256(plainToken);
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);

  await PasswordResetToken.create({
    userId: user._id,
    tokenHash,
    expiresAt,
    usedAt: null
  });

  const resetLink = `${env.FRONTEND_URL}/reset-password?token=${encodeURIComponent(
    plainToken
  )}`;

  await sendPasswordResetEmail(user.email, resetLink);
}

export async function resetPasswordWithToken(plainToken: string, newPassword: string) {
  const tokenHash = hashSha256(plainToken);
  const resetDoc = await PasswordResetToken.findOne({
    tokenHash,
    usedAt: null,
    expiresAt: { $gt: new Date() }
  }).exec();

  if (!resetDoc) return null;

  const user = await User.findById(resetDoc.userId).exec();
  if (!user) return null;

  const passwordHash = await bcrypt.hash(newPassword, 12);
  user.passwordHash = passwordHash;
  await user.save();

  resetDoc.usedAt = new Date();
  await resetDoc.save();

  // Invalidate refresh sessions so attacker can't keep using old tokens.
  await RefreshToken.updateMany(
    { userId: user._id, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  ).exec();

  return user;
}

