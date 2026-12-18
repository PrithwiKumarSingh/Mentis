import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as trashService from "../services/trash.service"


export const trashController = {
    getAll : asyncHandler(async (req:Request, res:Response) => {
                const content = await trashService.getUserTrash(req.userId)

                    res.status(200).json({
                    message: "trash fetched Successfully",
                    content: content,
                    });
                
    }),

    permanentlyDelete: asyncHandler(async (req:Request, res:Response) => {
                            await trashService.permanentlyDelete(req.userId, req.body.contentId)

                            res.status(200).json({
                                success: true,
                                message: "Content permanently deleted",
                            });

    })
}