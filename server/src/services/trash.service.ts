import { trashModel } from "../models/trash";
import { AppError } from "../utils/AppError";



export async function getUserTrash(userId: string){
    const result = await trashModel.find({userId}).populate("userId", "username").sort({ deletedAt: -1 });

    return result;
}

export async function permanentlyDelete(userId:string,contentId:string) {
    const result = await trashModel.deleteOne({
        _id: contentId,
        userId
    })

    if (result.deletedCount === 0) {
    throw new AppError(
      "Trash content not found",
      404
    );
  }

    
}