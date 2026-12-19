import cloudinary from "../config/cloudinary";

export function uploadAvatar(
  buffer: Buffer
): Promise<string> {
  return new Promise((resolve, reject) => {
    const uploadStream =
      cloudinary.uploader.upload_stream(
        {
          folder: "mentis/avatars",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }

          if (!result?.secure_url) {
            return reject(
              new Error("Avatar upload failed")
            );
          }

          resolve(result.secure_url);
        }
      );

    uploadStream.end(buffer);
  });
}