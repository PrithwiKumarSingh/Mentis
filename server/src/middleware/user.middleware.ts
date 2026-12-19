import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "../config/config";

export const userMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Token doesn't exist",
    });
  }

  try {
    const payload = jwt.verify(token, JWT_PASSWORD);
    if (typeof payload !== "object" || typeof payload.id !== "string") {
      return res.status(401).json({ message: "Invalid authentication token" });
    }

    req.userId = payload.id;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid authentication token" });
  }

};
