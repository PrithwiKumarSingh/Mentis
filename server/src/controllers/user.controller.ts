import { asyncHandler } from "../utils/asyncHandler";
import { Request, Response } from "express";
import * as userService from "../services/user.service"
import { NODE_ENV } from "../config/config";


const cookieOptions = {
  httpOnly: true,
  secure: NODE_ENV === "production",
  sameSite:
    NODE_ENV === "production"
      ? "none"
      : "lax",
  path: "/",
} as const;

export const userController = {
    getCurrentUser : asyncHandler(async(req:Request, res:Response)=>{
            const user = await userService.getCurrentUser(req.userId);

            res.status(200).json({
                user
            })
    }),
    deleteAccount: asyncHandler(async(req:Request, res:Response)=>{
        await userService.deleteUser(req.userId)
         res.clearCookie("token", cookieOptions)
         res.status(200).json({
            success: true,
            message: "Account deleted successfully",
        });
    }),
    updateProfile: asyncHandler(
  async (req: Request, res: Response) => {
    const updateData: {
      name?: string;
      avatarFile?: Express.Multer.File;
    } = {
      name: req.body.name,
    };

    if (req.file) {
      updateData.avatarFile = req.file;
    }

    const user = await userService.updateProfile(
      req.userId!,
      updateData
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  }
),
}