import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as authService from "../services/auth.service"
import {NODE_ENV} from "../config/config"

const cookieOptions = {
  httpOnly: true,
  secure: NODE_ENV === "production",
  sameSite:
    NODE_ENV === "production"
      ? "none"
      : "lax",
  path: "/",
} as const;


export const authController = {
    logout: asyncHandler((req:Request, res:Response) => {
            res.clearCookie("token", {
                httpOnly: true,
                secure: true,
                sameSite: "none",
                path: "/",
            });
            
            res.status(200).json({
                message: "Logged out Successfully",
            });
        }),

    signin: asyncHandler(async (req:Request, res:Response) => {
              const result = await authService.signin({
                email: req.body.email,
                password: req.body.password
              })

              res.cookie("token", result.token, cookieOptions)
              res.status(200).json({
                email: result.email,
                token: result.token,
                message: "Signin Successfully",
              });
    }),

    requestSignupOtp: asyncHandler(async (req:Request, res:Response) => {
                        const result = await authService.requestSignupOtp(
                          req.body.email,
                          req.body.password
                        )

                        res.status(200).json({
                          success:true,
                          message: result.message
                        })
    }),

    verifySignupOtp: asyncHandler(async (req:Request, res:Response) => {
                      const result = await authService.verifySignupOtp(req.body.email, req.body.otp);
                      res.cookie("token", result.token, cookieOptions);

                      res.status(201).json({
                        success: true,
                        user: result.user,
                        message: "Account created successfully",
                      });
    }),

    resendSignupOtp: asyncHandler(async (req:Request, res:Response)=>{
                        const result =await authService.resendSignupOtp(req.body.email);
                        
                        res.status(200).json({
                          success: true,
                          message: result.message,
                        });
    })
}