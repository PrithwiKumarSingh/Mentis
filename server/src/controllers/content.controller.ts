import { contentModel } from "../models/content";
import { trashModel } from "../models/trash";
import { Request, Response } from "express";
import { processExtraction } from "../services/processing";
import { asyncHandler } from "../utils/asyncHandler";
import ogs from "open-graph-scraper";
import * as contentService from "../services/content.service"

export const contentController = {
    create: asyncHandler(async (req: Request, res: Response) => {
                const {type, title, link, createdAt } = req.body;
                const restoreCreatedAt = createdAt ? new Date(createdAt) : undefined;
                const content = await contentService.createContent({
                    userId: req.userId,
                    type, 
                    link,
                    title,
                    ...(restoreCreatedAt && !Number.isNaN(restoreCreatedAt.getTime())
                        ? { createdAt: restoreCreatedAt }
                        : {}),
                })
                res.status(201).json({
                    message: "Content added successfully",
                    contentId: content._id,
                });
     }),

    getAll: asyncHandler(async (req: Request, res: Response) => {
                const result = await contentService.getUserContent(req.userId);

                res.status(200).json({
                    message: "Content fetched Successfully",
                    content: result,
                });
    }),

    moveToTrash: asyncHandler(async (req: Request, res: Response) => {
                    const {contentId} = req.body;
                    await contentService.moveToTrash(req.userId, contentId);

                    res.status(200).json({
                        success: true,
                        message: "Content moved to trash",
                    });
    })

    
    
}
