import express from "express";
import { userMiddleware } from "../middleware/user.middleware";
import { contentController } from "../controllers/content.controller";

const router = express.Router();

router.post("/", userMiddleware, contentController.create);

router.get("/", userMiddleware, contentController.getAll);

router.delete("/", userMiddleware, contentController.moveToTrash);

export default router;
