import mongoose from "mongoose";

import { User } from "../Schema/user";
import { contentModel } from "../Schema/content";
import { LinkModel } from "../Schema/link";
import { trashModel } from "../Schema/trash";

export const deleteUser = async (userId: string) => {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      await contentModel.deleteMany({ userId }).session(session);

      await LinkModel.deleteMany({ userId }).session(session);

      await trashModel.deleteMany({ userId }).session(session);

      await User.findByIdAndDelete(userId).session(session);
    });
  } finally {
    await session.endSession();
  }
};