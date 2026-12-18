import passport from "./config/passport";
import express from "express";
import { main } from "./db";
import { User } from "./models/user";
import cookieParser from "cookie-parser";
import cors from "cors";
import { FRONTEND_URL } from "./config/config";
import googleAuthRouter from "./routes/googleAuth.routes";
import bcrypt from "bcrypt";

import authRouter from "./routes/auth.routes"
import brainRouter from "./routes/brain.routes"
import contentRouter from "./routes/content.routes"
import trashRouter from "./routes/trash.routes"
import userRouter from "./routes/user.routes"

const app = express();
app.use(express.json());
app.use(passport.initialize());
app.use(cookieParser());
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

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




// app.post("/api/v1/signup/request-otp", async (req, res) => {
//   const email = req.body.email.trim().toLowerCase();
//   const password = req.body.password;

//   if (!email || !password) {
//     res.status(401).json({ message: "Email and Password are required" });
//   }

//   try {
//     const existingUser = await User.findOne({ email });

//     if (existingUser) {
//       res.status(409).json({ message: "Email already Register." });
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const name = email.replace(/@.*$/, "").replace(/\d/g, "");
//   } catch (error) {}
// });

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
