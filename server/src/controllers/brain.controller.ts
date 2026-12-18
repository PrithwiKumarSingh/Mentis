import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as brainService from "../services/brain.service"

export const brainController = {
    enableSharing: asyncHandler(async (req:Request,res:Response)=>{
        const hash = await brainService.enableSharing(req.userId)

        res.status(200).json({
            hash
        })
    }),
    getShareLink: asyncHandler(async (req:Request, res:Response)=>{
        const hash = await brainService.getShareLink(req.userId)

        res.status(200).json({
            hash
        })
    }),
    disableSharing: asyncHandler(async (req:Request, res:Response)=>{
        await brainService.disableSharing(req.userId);

        res.status(200).json({
            message: "Sharing disabled",
        });
    }),
    getSharedBrain: asyncHandler(async (req:Request, res:Response)=>{
        const hash = (req.params.shareLink) as string;

        const content = await brainService.getSharedBrain(hash)

        res.status(200).json({
            username: content.username,
            content: content.content,
        });
    }),
}