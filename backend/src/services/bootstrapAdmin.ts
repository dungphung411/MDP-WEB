import bcrypt from 'bcrypt';

import { env } from '../config/env';
import { User, type UserRole } from '../models/User';

export async function ensureAdminAccount() {
  const adminEmail = env.ADMIN_EMAIL?.toLowerCase().trim();
  const adminPassword = env.ADMIN_PASSWORD;
  const adminName = env.ADMIN_NAME ?? '';

  if (!adminEmail || !adminPassword) return;

  const existing = await User.findOne({ email: adminEmail }).exec();
  if (existing) {
    // If user exists but role isn't admin, we can upgrade it.
    if ((existing.role as UserRole) !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
    return;
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await User.create({
    email: adminEmail,
    passwordHash,
    name: adminName,
    role: 'admin'
  });
}

