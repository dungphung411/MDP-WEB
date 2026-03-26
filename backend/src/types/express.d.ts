import 'express';
import type { UserDoc } from '../models/User';

declare module 'express' {
  export interface Request {
    authUser?: Pick<UserDoc, '_id' | 'email' | 'role'>;
  }
}

