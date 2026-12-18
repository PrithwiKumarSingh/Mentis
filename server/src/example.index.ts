import passport from "./config/passport";
import express from "express";
import { main } from "./db";
import jwt from "jsonwebtoken";
import { User } from "./models/user";
import cookieParser from "cookie-parser";
import { contentModel } from "./models/content";
import { userMiddleware } from "./middleware/middleware";
import { JWT_PASSWORD } from "./config/config";
import { LinkModel } from "./models/link";
import { trashModel } from "./models/trash";
import { random } from "./utils/utils";
import cors from "cors";
import { FRONTEND_URL } from "./config/config";
import ogs from "open-graph-scraper";
import googleAuthRouter from "./routes/googleAuth.routes";
import { processExtraction } from "./services/processing";
import { AccountNotFoundError, deleteUser } from "./services/user.service";
import bcrypt from "bcrypt";

const app = express();
app.use(express.json());
app.use(passport.initialize());
app.use(cookieParser());
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

app.use("/api/auth", googleAuthRouter);

app.post("/api/v1/signup", );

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

app.post("/api/v1/signin", );

app.post("/api/v1/logout", );




// content router -- DONE
app.post("/api/v1/content", userMiddleware, );
app.get("/api/v1/content", userMiddleware, );
app.delete("/api/v1/content", userMiddleware, );

// share link brain 

app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
  const share = req.body.share;
  if (share) {
    const existingLink = await LinkModel.findOne({
      userId: req.userId,
    });

    if (existingLink) {
      res.json({
        hash: existingLink.hash,
      });
      return;
    }

    const hash = random(10);
    await LinkModel.create({
      userId: req.userId,
      hash: hash,
    });

    res.json({
      hash: hash,
    });
  } else {
    await LinkModel.deleteOne({
      userId: req.userId,
    });
    res.json({
      message: "Removed Link",
    });
  }
});
app.get("/api/v1/brain/link", userMiddleware, async (req, res) => {
  const existingLink = await LinkModel.findOne({
    userId: req.userId,
  });

  res.json({
    hash: existingLink?.hash ?? null,
  });
});

app.get("/api/v1/brain/:shareLink", async (req, res) => {
  const hash = req.params.shareLink;

  const link = await LinkModel.findOne({
    hash,
  });

  if (!link) {
    res.status(411).json({
      message: "Sorry Incorrect input",
    });
    return;
  }

  // userID
  const content = await contentModel
    .find({
      userId: link.userId,
    })
    .sort({ createdAt: -1 });

  const user = await User.findOne({
    _id: link.userId,
  });

  if (!user) {
    res.status(411).json({
      message: "user not found, error should idelly not happen",
    });

    return;
  }

  res.status(200).json({
    username: user.name,
    content: content,
  });
});




// trash -- DONE
app.get("/api/v1/trash", userMiddleware, );

app.delete("/api/v1/trash", userMiddleware, async (req, res) => {
  try {
    const { contentId } = req.body;

    await trashModel.deleteOne({
      _id: contentId,
      userId: req.userId,
    });

    res.status(200).json({
      message: "Permanent Deleted Successfully",
    });
  } catch (e) {
    res.status(403).json({
      message: e,
    });
  }
});

// user accounts
app.delete("/api/v1/me", userMiddleware, async (req, res) => {
  try {
    await deleteUser(req.userId);

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    if (error instanceof AccountNotFoundError) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    console.error("Account deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Account deletion failed",
    });
  }
});
app.get("/api/v1/me", userMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).select("name email avatar");
  res.status(200).json({
    user,
  });
});

// app.get("/api/v1/brain/:shareContent", (req,res)=>{
//     const hash = req.params.shareContent;

//     const link = await
// })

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
