import { NextFunction, Request, Response } from "express";
import { Role } from "../models/operative.model";

export const authorizeRoles = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.operative) {
      res.status(401).json({
        error: "Unauthorized. No authenticated operative."
      });
      return;
    }

    if (!allowedRoles.includes(req.operative.role)) {
      res.status(403).json({
        error: "Forbidden: Insufficient clearance level."
      });
      return;
    }

    next();
  };
};