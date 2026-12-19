import mongoose from "mongoose";

import { User } from "../models/user";
import { contentModel } from "../models/content";
import { LinkModel } from "../models/link";
import { trashModel } from "../models/trash";
import { AppError } from "../utils/AppError";
import { uploadAvatar } from "./fileUpload.service";

export class AccountNotFoundError extends Error {
  constructor() {
    super("Account not found");
    this.name = "AccountNotFoundError";
  }
}


export async function getCurrentUser(userId: string) {
  const user = await User.findById(userId)
    .select("name email avatar")
    .lean();

  if (!user) {
    throw new AppError(
      "User not found",
      404
    );
  }

  return user;
}

export const deleteUser = async (userId: string) => {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      const user = await User.findById(userId).session(session);
      if (!user) {
        throw new AccountNotFoundError();
      }

      await contentModel.deleteMany({ userId }).session(session);

      await LinkModel.deleteMany({ userId }).session(session);

      await trashModel.deleteMany({ userId }).session(session);

      await User.deleteOne({ _id: user._id }).session(session);
    });
  } finally {
    await session.endSession();
  }
};

export async function updateProfile(
  userId: string,
  input: {
    name?: string | undefined;
    avatarFile?: Express.Multer.File | undefined;
  }
) {
  const updates: {
    name?: string;
    avatar?: string;
  } = {};

  if (input.name !== undefined) {
    if (typeof input.name !== "string") {
      throw new AppError("Invalid name", 400);
    }

    const name = input.name.trim();

    if (name.length < 2 || name.length > 50) {
      throw new AppError(
        "Name must be between 2 and 50 characters",
        400
      );
    }

    updates.name = name;
  }

  if (input.avatarFile) {
    const avatarUrl = await uploadAvatar(
      input.avatarFile.buffer
    );

    updates.avatar = avatarUrl;
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError(
      "No profile changes provided",
      400
    );
  }

  const user = await User.findByIdAndUpdate(
    userId,
    {
      $set: updates,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )
    .select("name email avatar")
    .lean();

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
}