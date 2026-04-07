import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { Role } from "../models/operative.model";

interface TokenPayload {
  id: number;
  codename: string;
  role: Role;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  });
};

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.jwtSecret) as TokenPayload;
};