import { Role } from "../models/operative.model";

declare global {
  namespace Express {
    interface Request {
      operative?: {
        id: number;
        codename: string;
        role: Role;
      };
    }
  }
}

export {};