import  express from "express"
import { userMiddleware } from "../middleware/middleware"


const router = express.Router()

router.post("/", userMiddleware, contentController.create);