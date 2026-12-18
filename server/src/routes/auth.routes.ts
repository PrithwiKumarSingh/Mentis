import express from "express"
import { userMiddleware } from "../middleware/middleware";
import { authController } from "../controllers/auth.controller";

const router = express.Router();

router.post("/logout", userMiddleware, authController.logout)

router.post("/signin", authController.signin)

router.post("/signup", authController.signup)

export default router