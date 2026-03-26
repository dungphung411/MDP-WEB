import crypto from 'crypto';

export function hashSha256(input: string) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

// Base64url token suitable for cookies/URLs
export function generateRandomToken(bytes = 48) {
  return crypto.randomBytes(bytes).toString('base64url');
}

