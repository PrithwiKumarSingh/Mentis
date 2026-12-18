import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";


export const brainController = {
    enableSharing: asyncHandler(),
    getShareLink: asyncHandler(),
    disableSharing: asyncHandler(),
    getSharedBrain: asyncHandler(),
}