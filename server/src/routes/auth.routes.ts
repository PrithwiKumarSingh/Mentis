import express from "express";
import { userMiddleware } from "../middleware/user.middleware";
import { authController } from "../controllers/auth.controller";

const router = express.Router();

router.post("/logout", userMiddleware, authController.logout);

router.post("/signin", authController.signin);

router.post("/signup/request-otp", authController.requestSignupOtp);

router.post("/signup/verify-otp", authController.verifySignupOtp);

router.post("/signup/resend-otp", authController.resendSignupOtp);

export default router;
