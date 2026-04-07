import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";

export const authenticateBadge = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      error: "Access denied. No clearance badge provided."
    });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);

    req.operative = {
      id: decoded.id,
      codename: decoded.codename,
      role: decoded.role
    };

    next();
  } catch (error) {
    res.status(401).json({
      error: "Invalid or expired clearance badge."
    });
  }
};