import ogs from 'open-graph-scraper'
import { contentModel } from '../models/content';
import { processExtraction } from './processing';
import { AppError } from '../utils/AppError';
import { trashModel } from '../models/trash';

type CreateContentInput = {
    userId : string;
    type: string;
    title: string;
    link: string;
    createdAt?: Date;
}


export async function createContent(input: CreateContentInput) {
    const {type, userId, title, link, createdAt} = input;

    const {result} = await ogs({
        url: link
    })

    const data = await contentModel.create({
        userId,
        type,
        title,
        link,
        ...(createdAt ? { createdAt } : {}),
        metadata:{
            title: result.ogTitle || "",
            description: result.ogDescription || "",
            image: result.ogImage?.[0]?.url || "",
            siteName: result.ogSiteName || "",
            favicon: result.favicon || "",
            publishedAt: result.ogDate || "",
        },
        tags: [],
    })

    processExtraction(data._id.toString()).catch((err) =>
          console.error("Extraction Error:", err),
        );

    return data
}

export async function getUserContent(userId: string){
    const content = await contentModel.find({userId})
                    .populate("userId", "name")
                    .sort({ createdAt: -1});

    return content;
}

export async function moveToTrash(userId: string, contentId: string) {
    const content = await contentModel.findOne({
        _id: contentId,
        userId
    })

    if(!content){
        throw new AppError("content not found", 404)
    }

    await trashModel.create({
        ...content.toObject(),
        deletedAt: new Date(),
        originalCreatedAt: content.createdAt,
    });

  await contentModel.deleteOne({
    _id: contentId,
    userId,
  });
}
