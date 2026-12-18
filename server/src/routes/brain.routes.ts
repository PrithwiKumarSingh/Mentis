import express from "express"
import { userMiddleware } from "../middleware/middleware";
import { brainController } from "../controllers/brain.controller";

const router = express.Router();

router.put("/share", userMiddleware, brainController.enableSharing)

router.get("/share", userMiddleware, brainController.getShareLink)

router.delete("/share", userMiddleware, brainController.disableSharing)

router.get("/:shareLink" ,userMiddleware,brainController.getSharedBrain)

export default router;