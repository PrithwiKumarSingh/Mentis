// import passport from "./config/passport";
// import express from "express";
// import { main } from "./db";
// import jwt from "jsonwebtoken";
// import { User } from "./models/user";
// import cookieParser from "cookie-parser";
// import { contentModel } from "./models/content";
// import { userMiddleware } from "./middleware/middleware";
// import { JWT_PASSWORD } from "./config/config";
// import { LinkModel } from "./models/link";
// import { trashModel } from "./models/trash";
// import { random } from "./utils/utils";
// import cors from "cors";
// import { FRONTEND_URL } from "./config/config";
// import ogs from "open-graph-scraper";
// import googleAuthRouter from "./routes/googleAuth.routes";
// import { processExtraction } from "./services/processing";
// import { AccountNotFoundError, deleteUser } from "./services/user.service";
// import bcrypt from "bcrypt";

// const app = express();
// app.use(express.json());
// app.use(passport.initialize());
// app.use(cookieParser());
// app.use(cors({ origin: FRONTEND_URL, credentials: true }));

// app.use("/api/auth", googleAuthRouter);

// app.post("/api/v1/signup", async (req, res) => {
//   const body = req.body && typeof req.body === "object" ? req.body : {};
//   const email =
//     typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
//   const password = typeof body.password === "string" ? body.password : "";

//   if (!email || !password) {
//     return res.status(400).json({ message: "Email and password are required" });
//   }

//   if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     return res.status(400).json({ message: "Enter a valid email address" });
//   }

//   if (Buffer.byteLength(password, "utf8") > 72) {
//     return res
//       .status(400)
//       .json({ message: "Password exceeds the supported length" });
//   }

//   try {
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(409).json({ message: "Email already registered" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const name = email.replace(/@.*$/, "").replace(/\d/g, "");
//     const user = await User.create({ name, email, password: hashedPassword });

//     return res.status(201).json({
//       message: "user signup successfully",
//       email: user.email,
//     });
//   } catch (error: any) {
//     if (error?.code === 11000) {
//       return res.status(409).json({ message: "Email already registered" });
//     }

//     console.error("Signup Error:", error);
//     return res.status(500).json({ message: "Signup failed!" });
//   }
// });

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

// app.post("/api/v1/signin", async (req, res) => {
//   const email = req.body.email;
//   const password = req.body.password;

//   try {
//     const user = await User.findOne({
//       email: email.toLowerCase().trim(),
//     }).select("+password");

//     if (!user || !user.password) {
//       return res.status(401).json({
//         message: "Invalid email or password",
//       });
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     if (!isPasswordValid) {
//       return res.status(401).json({
//         message: "Invalid email or password",
//       });
//     }

//     const token = jwt.sign(
//       {
//         id: user._id,
//       },
//       JWT_PASSWORD,
//     );

//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "none",
//     });

//     res.status(200).json({
//       email,
//       token,
//       message: "Signin Successfully",
//     });
//   } catch (e) {
//     res.status(500).json({
//       message: "Unknown error occurred",
//     });
//   }
// });

// app.post("/api/v1/logout", (req, res) => {
//   res.clearCookie("token", {
//     httpOnly: true,
//     secure: true,
//     sameSite: "none",
//     path: "/",
//   });

//   res.status(200).json({
//     message: "Logged out Successfully",
//   });
// });

// app.get("/api/v1/me", userMiddleware, async (req, res) => {
//   const user = await User.findById(req.userId).select("name email avatar");
//   res.status(200).json({
//     user,
//   });
// });
// app.post("/api/v1/content", userMiddleware, async (req, res) => {
//   try {
//     const type = req.body.type;
//     const title = req.body.title;
//     const link = req.body.link;
//     const { result } = await ogs({
//       url: link,
//     });
//     const data = await contentModel.create({
//       type,
//       title,
//       link,
//       metadata: {
//         title: result.ogTitle || "",
//         description: result.ogDescription || "",
//         image: result.ogImage?.[0]?.url || "",
//         siteName: result.ogSiteName || "",
//         favicon: result.favicon || "",
//         publishedAt: result.ogDate || "",
//       },
//       // @ts-ignore
//       userId: req.userId,
//       tags: [],
//     });
//     processExtraction(data._id.toString()).catch((err) =>
//       console.error("Extraction Error:", err),
//     );

//     res.status(201).json({
//       success: true,
//       message: "Content Added Successfully",
//       contentId: data._id,
//     });
//   } catch (e: any) {
//     console.error(e);
//     return res.status(403).json({
//       message: e.message || "Invalid Content",
//     });
//   }
// });
// app.get("/api/v1/content", userMiddleware, async (req, res) => {
//   try {
//     // @ts-ignore
//     const userId = req.userId;
//     const content = await contentModel
//       .find({ userId })
//       .populate("userId", "name")
//       .sort({ createdAt: -1 });
//     if (content.length === 0) {
//       return res.status(200).json({
//         message: "No content found",
//         content: [],
//       });
//     }

//     res.status(200).json({
//       message: "Content fetched Successfully",
//       content: content,
//     });
//   } catch (err: any) {
//     console.log(err);
//     res.status(403).json({
//       message: "Error : ",
//       error: err.message,
//     });
//   }
// });
// app.delete("/api/v1/content", userMiddleware, async (req, res) => {
//   try {
//     const { contentId } = req.body;

//     const data = await contentModel.findOne({
//       _id: contentId,
//       userId: req.userId,
//     });

//     if (!data) {
//       return res.status(404).json({
//         message: "content not found",
//       });
//     }
//     await trashModel.create({
//       ...data.toObject(),
//       deletedAt: new Date(),
//     });

//     await contentModel.deleteOne({
//       _id: contentId,
//       userId: req.userId,
//     });

//     res.status(200).json({
//       message: "Deleted Successfully",
//     });
//   } catch (e) {
//     res.status(403).json({
//       message: e,
//     });
//   }
// });

// app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
//   const share = req.body.share;
//   if (share) {
//     const existingLink = await LinkModel.findOne({
//       userId: req.userId,
//     });

//     if (existingLink) {
//       res.json({
//         hash: existingLink.hash,
//       });
//       return;
//     }

//     const hash = random(10);
//     await LinkModel.create({
//       userId: req.userId,
//       hash: hash,
//     });
//     res.json({
//       hash: hash,
//     });
//   } else {
//     await LinkModel.deleteOne({
//       userId: req.userId,
//     });
//     res.json({
//       message: " Removed Link",
//     });
//   }
// });
// app.get("/api/v1/brain/link", userMiddleware, async (req, res) => {
//   const existingLink = await LinkModel.findOne({
//     userId: req.userId,
//   });

//   res.json({
//     hash: existingLink?.hash ?? null,
//   });
// });

// app.get("/api/v1/brain/:shareLink", async (req, res) => {
//   const hash = req.params.shareLink;

//   const link = await LinkModel.findOne({
//     hash,
//   });

//   if (!link) {
//     res.status(411).json({
//       message: "Sorry Incorrect input",
//     });
//     return;
//   }

//   // userID
//   const content = await contentModel
//     .find({
//       userId: link.userId,
//     })
//     .sort({ createdAt: -1 });

//   const user = await User.findOne({
//     _id: link.userId,
//   });

//   if (!user) {
//     res.status(411).json({
//       message: "user not found, error should idelly not happen",
//     });

//     return;
//   }

//   res.status(200).json({
//     username: user.name,
//     content: content,
//   });
// });

// app.get("/api/v1/trash", userMiddleware, async (req, res) => {
//   try {
//     // @ts-ignore
//     const userId = req.userId;
//     const content = await trashModel
//       .find({ userId })
//       .populate("userId", "username");

//     if (content.length === 0) {
//       return res.status(200).json({
//         message: "No content found",
//         content: [],
//       });
//     }

//     res.status(200).json({
//       message: "trash fetched Successfully",
//       content: content,
//     });
//   } catch (err: any) {
//     console.log(err);
//     res.status(403).json({
//       message: "Error : ",
//       error: err.message,
//     });
//   }
// });

// app.delete("/api/v1/trash", userMiddleware, async (req, res) => {
//   try {
//     const { contentId } = req.body;

//     await trashModel.deleteOne({
//       _id: contentId,
//       userId: req.userId,
//     });

//     res.status(200).json({
//       message: "Permanent Deleted Successfully",
//     });
//   } catch (e) {
//     res.status(403).json({
//       message: e,
//     });
//   }
// });

// // delete user accounts
// app.delete("/delete-account", userMiddleware, async (req, res) => {
//   try {
//     await deleteUser(req.userId);

//     return res.status(200).json({
//       success: true,
//       message: "Account deleted successfully",
//     });
//   } catch (error) {
//     if (error instanceof AccountNotFoundError) {
//       return res.status(404).json({
//         success: false,
//         message: "Account not found",
//       });
//     }

//     console.error("Account deletion error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Account deletion failed",
//     });
//   }
// });

// // app.get("/api/v1/brain/:shareContent", (req,res)=>{
// //     const hash = req.params.shareContent;

// //     const link = await
// // })

// main()
//   .then(() => {
//     const port = 3000;
//     app.listen(port, "0.0.0.0", () => {
//       console.log(`Server Started On Port : ${port}`);
//     });
//   })
//   .catch((e: any) => {
//     console.log("Error : " + e);
//   });
