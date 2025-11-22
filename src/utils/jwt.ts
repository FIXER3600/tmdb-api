import jwt, { SignOptions } from "jsonwebtoken";

import { env } from '../config/env';

export const signToken = (payload: object) => {
  const options: SignOptions = { expiresIn: "1h" };
  return jwt.sign(payload, process.env.JWT_SECRET as string, options);
};


export const verifyToken = (token: string) =>
  jwt.verify(token, env.jwt.secret) as { userId: number };
