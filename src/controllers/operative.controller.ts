import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { operatives } from "../data/db";
import { generateToken } from "../utils/jwt";
import { Role } from "../models/operative.model";

export const recruitOperative = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { codename, password, role } = req.body as {
      codename?: string;
      password?: string;
      role?: Role;
    };

    if (!codename || !password || !role) {
      res.status(400).json({
        error: "codename, password, and role are required."
      });
      return;
    }

    if (!["FIELD_AGENT", "DIRECTOR"].includes(role)) {
      res.status(400).json({
        error: "Role must be FIELD_AGENT or DIRECTOR."
      });
      return;
    }

    const existingOperative = operatives.find(
      (operative) => operative.codename === codename
    );

    if (existingOperative) {
      res.status(409).json({
        error: "Operative codename already exists."
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    operatives.push({
      id: operatives.length + 1,
      codename,
      password: hashedPassword,
      role
    });

    res.status(201).json({
      message: "Operative successfully securely registered."
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error during operative recruitment."
    });
  }
};

export const authenticateOperative = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { codename, password } = req.body as {
      codename?: string;
      password?: string;
    };

    if (!codename || !password) {
      res.status(400).json({
        error: "codename and password are required."
      });
      return;
    }

    const operative = operatives.find((op) => op.codename === codename);

    if (!operative) {
      res.status(401).json({
        error: "Invalid credentials."
      });
      return;
    }

    const isMatch = await bcrypt.compare(password, operative.password);

    if (!isMatch) {
      res.status(401).json({
        error: "Invalid credentials."
      });
      return;
    }

    const token = generateToken({
      id: operative.id,
      codename: operative.codename,
      role: operative.role
    });

    res.status(200).json({
      clearanceBadge: token
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error during authentication."
    });
  }
};