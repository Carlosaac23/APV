import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

import { env } from '../config/env.js';

export function generateJWT(userID: ObjectId) {
  return jwt.sign({ userID }, env.JWT_SECRET, {
    expiresIn: '30d',
  });
}
