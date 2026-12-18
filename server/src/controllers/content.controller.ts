import { contentModel } from "../models/content";
import { trashModel } from "../models/trash";
import { Request, Response } from "express";
import { processExtraction } from "../services/processing";
import { asyncHandler } from "../utils/asyncHandler";
import ogs from "open-graph-scraper";


export const contentController = {
    create: asyncHandler(async (req: Request, res: Response) => {
                try {
                    const {type, title, link} = req.body;

                    const { result } = await ogs({
                            url: link,
                    });
                    const data = await contentModel.create({
                            type,
                            title,
                            link,
                            metadata: {
                                title: result.ogTitle || "",
                                description: result.ogDescription || "",
                                image: result.ogImage?.[0]?.url || "",
                                siteName: result.ogSiteName || "",
                                favicon: result.favicon || "",
                                publishedAt: result.ogDate || "",
                            },
                            userId: req.userId,
                            tags: [],
                    });
                    processExtraction(data._id.toString()).catch((err) =>
                    console.error("Extraction Error:", err),
                    );
                
                    res.status(201).json({
                        success: true,
                        message: "Content Added Successfully",
                        contentId: data._id,
                    });
                } catch (e: any) {
                    console.error(e);
                    return res.status(403).json({
                    message: e.message || "Invalid Content",
                    });
                }
     }),

    getAll: asyncHandler(async (req: Request, res: Response) => {
                try {
                    const userId = req.userId;
                    const content = await contentModel
                    .find({ userId })
                    .populate("userId", "name")
                    .sort({ createdAt: -1 });
                    if (content.length === 0) {
                    return res.status(200).json({
                        message: "No content found",
                        content: [],
                    });
                    }
                
                    res.status(200).json({
                    message: "Content fetched Successfully",
                    content: content,
                    });
                } catch (err: any) {
                    console.log(err);
                    res.status(403).json({
                    message: "Error : ",
                    error: err.message,
                    });
                }
    }),

    moveToTrash: asyncHandler(async (req: Request, res: Response) => {
                    try {
                        const { contentId } = req.body;
                    
                        const data = await contentModel.findOne({
                        _id: contentId,
                        userId: req.userId,
                        });
                    
                        if (!data) {
                        return res.status(404).json({
                            message: "content not found",
                        });
                        }
                        await trashModel.create({
                        ...data.toObject(),
                        deletedAt: new Date(),
                        });
                    
                        await contentModel.deleteOne({
                        _id: contentId,
                        userId: req.userId,
                        });
                    
                        res.status(200).json({
                        message: "Deleted Successfully",
                        });
                    } catch (e) {
                        res.status(403).json({
                        message: e,
                        });
                    }
    })

    
    
}