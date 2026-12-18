import express from "express"
import { userMiddleware } from "../middleware/middleware";


const router = express.Router();

router.get("/", userMiddleware, trashController.getAll)

router.delete("/", userMiddleware, trashController.permanentlyDelete)

export default router;