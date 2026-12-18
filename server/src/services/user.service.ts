import mongoose from "mongoose";

import { User } from "../models/user";
import { contentModel } from "../models/content";
import { LinkModel } from "../models/link";
import { trashModel } from "../models/trash";

export class AccountNotFoundError extends Error {
  constructor() {
    super("Account not found");
    this.name = "AccountNotFoundError";
  }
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
