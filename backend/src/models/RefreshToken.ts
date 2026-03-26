import { InferSchemaType, Schema, model } from 'mongoose';

const refreshTokenSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    tokenHash: {
      type: String,
      required: true,
      index: true
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true
    },
    revokedAt: {
      type: Date,
      default: null
    },
    rememberMe: {
      type: Boolean,
      default: false,
      index: true
    },
    replacedByTokenHash: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

// We allow multiple refresh tokens per user; uniqueness is enforced by tokenHash
refreshTokenSchema.index({ tokenHash: 1 }, { unique: true });

export type RefreshTokenDoc = InferSchemaType<typeof refreshTokenSchema>;

export const RefreshToken = model('RefreshToken', refreshTokenSchema);

