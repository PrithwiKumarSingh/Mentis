import express from "express"
import { userMiddleware } from "../middleware/middleware";

const router = express.Router();

router.post("/logout", userMiddleware, authController.logout)

router.post("/signin", authController.signin)

router.post("/signup", authController.signup)

