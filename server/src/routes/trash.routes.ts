import express from "express";
import { userMiddleware } from "../middleware/user.middleware";
import { trashController } from "../controllers/trash.controller";

const router = express.Router();

router.get("/", userMiddleware, trashController.getAll);

router.delete("/", userMiddleware, trashController.permanentlyDelete);

export default router;
