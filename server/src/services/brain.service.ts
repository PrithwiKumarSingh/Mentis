// src/services/brain.service.ts

import { LinkModel } from "../models/link";
import { User } from "../models/user";
import { contentModel } from "../models/content";
import { AppError } from "../utils/AppError";
import { random } from "../utils/utils";

export async function enableSharing(userId: string) {
  const existingLink = await LinkModel.findOne({
    userId,
  });

  if (existingLink) {
    return existingLink.hash;
  }

  const hash = random(10);

  const newLink = await LinkModel.create({
    userId,
    hash,
  });

  return newLink.hash;
}

export async function getShareLink(userId: string) {
  const existingLink = await LinkModel.findOne({
    userId,
  });

  return existingLink?.hash ?? null;
}

export async function disableSharing(userId: string) {
  await LinkModel.deleteOne({
    userId,
  });
}

export async function getSharedBrain(
  shareLink: string
) {
  const link = await LinkModel.findOne({
    hash: shareLink,
  });

  if (!link) {
    throw new AppError(
      "Invalid share link",
      404
    );
  }

  const user = await User.findById(link.userId)
    .select("name")
    .lean();

  if (!user) {
    throw new AppError(
      "User not found",
      404
    );
  }

  const content = await contentModel
    .find({
      userId: link.userId,
    })
    .select("-userId -__v")
    .sort({ createdAt: -1 })
    .lean();

  return {
    username: user.name,
    content,
  };
}