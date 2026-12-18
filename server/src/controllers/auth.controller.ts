import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as authService from "../services/auth.service"


const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite:
    process.env.NODE_ENV === "production"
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

    signup: asyncHandler(async (req, res) => {
            const result = await authService.signup({
              email: req.body.email,
              password: req.body.password
            })
            res.status(201).json({
            email: result.email,
            message: "Signup successful",
          });
    })
}