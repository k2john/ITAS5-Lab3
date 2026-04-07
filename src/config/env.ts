import dotenv from "dotenv";
import { SignOptions } from "jsonwebtoken";

dotenv.config();

export const env: {
  port: string;
  jwtSecret: string;
  jwtExpiresIn: SignOptions["expiresIn"];
} = {
  port: process.env.PORT || "5000",
  jwtSecret: process.env.JWT_SECRET || "supersecretclearancekey",
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN || "1h") as SignOptions["expiresIn"]
};