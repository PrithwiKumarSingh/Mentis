// src/controllers/passwordReset.controller.ts

import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as passwordResetService from "../services/passwordReset.service";

export const passwordResetController = {
  requestOtp: asyncHandler(
    async (req: Request, res: Response) => {
      const result =
        await passwordResetService.requestPasswordResetOtp(
          req.body.email
        );

      res.status(200).json({
        success: true,
        message: result.message,
      });
    }
  ),

  resetPassword: asyncHandler(
    async (req: Request, res: Response) => {
      const result =
        await passwordResetService.resetPassword(
          req.body.email,
          req.body.otp,
          req.body.newPassword
        );

      res.status(200).json({
        success: true,
        message: result.message,
      });
    }
  ),
};