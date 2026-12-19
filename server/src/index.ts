import passport from "./config/passport";
import express from "express";
import { main } from "./db";
import cookieParser from "cookie-parser";
import cors from "cors";
// import { FRONTEND_URL } from "./config/config";
import googleAuthRouter from "./routes/googleAuth.routes";
import authRouter from "./routes/auth.routes"
import brainRouter from "./routes/brain.routes"
import contentRouter from "./routes/content.routes"
import trashRouter from "./routes/trash.routes"
import userRouter from "./routes/user.routes"
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();
const allowedOrigins = [
  "https://usementis.app",
  "https://www.usementis.app",
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      console.log("Request origin:", origin);

      // Allows Postman/server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("Blocked origin:", origin);
      return callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(passport.initialize());
app.use(cookieParser());

app.use("/api/auth", googleAuthRouter);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/content", contentRouter);
app.use("/api/v1/brain", brainRouter)
app.use("/api/v1/trash", trashRouter)

app.use(errorMiddleware);

main()
  .then(() => {
    const port = 3000;
    app.listen(port, "0.0.0.0", () => {
      console.log(`Server Started On Port : ${port}`);
    });
  })
  .catch((e: any) => {
    console.log("Error : " + e);
  });
