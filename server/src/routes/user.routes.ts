import express from "express";
import { userMiddleware } from "../middleware/user.middleware";
import { userController } from "../controllers/user.controller";
import { uploadAvatar } from "../middleware/upload.middleware";

const router = express.Router();

router.get("/me", userMiddleware, userController.getCurrentUser);

router.delete("/me", userMiddleware, userController.deleteAccount);

router.patch(
  "/me/profile",
  userMiddleware,
  uploadAvatar.single("avatar"),
  userController.updateProfile
);

export default router;
