import nodemailer from 'nodemailer';
import { env } from '../config/env';

export async function sendPasswordResetEmail(toEmail: string, resetLink: string) {
  // If SMTP is not configured, we still resolve so flow continues (link logged for dev).
  if (!env.SMTP_HOST || !env.SMTP_PORT) {
    // eslint-disable-next-line no-console
    console.log(`[DEV] Password reset link for ${toEmail}: ${resetLink}`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: false,
    auth:
      env.SMTP_USER && env.SMTP_PASS
        ? {
            user: env.SMTP_USER,
            pass: env.SMTP_PASS
          }
        : undefined
  });

  await transporter.sendMail({
    from: env.SMTP_FROM,
    to: toEmail,
    subject: 'Password reset',
    text: `You requested a password reset. Click the link: ${resetLink}`,
    html: `<p>You requested a password reset.</p><p><a href="${resetLink}">Reset password</a></p>`
  });
}

