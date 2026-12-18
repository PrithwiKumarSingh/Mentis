import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { trashModel } from "../models/trash";


export const trashController = {
    getAll : asyncHandler(async (req, res) => {
                try {
                    const userId = req.userId;
                    const content = await trashModel
                    .find({ userId })
                    .populate("userId", "username");
                
                    if (content.length === 0) {
                    return res.status(200).json({
                        message: "No content found",
                        content: [],
                    });
                    }
                
                    res.status(200).json({
                    message: "trash fetched Successfully",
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

    permanentlyDelete: asyncHandler(async (req, res) => {
                            try {
                                const { contentId } = req.body;

                                await trashModel.deleteOne({
                                _id: contentId,
                                userId: req.userId,
                                });

                                res.status(200).json({
                                message: "Permanent Deleted Successfully",
                                });
                            } catch (e) {
                                res.status(403).json({
                                message: e,
                                });
                            }
    })
}