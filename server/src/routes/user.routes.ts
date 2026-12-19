import express from "express";
import { userMiddleware } from "../middleware/user.middleware";
import { userController } from "../controllers/user.controller";

const router = express.Router();

router.get("/me", userMiddleware, userController.getCurrentUser);

router.delete("/me", userMiddleware, userController.deleteAccount);

export default router;
