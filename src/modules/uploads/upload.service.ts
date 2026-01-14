import cloudinary from "../../config/cloudinary";

export class UploadService {
  static async uploadImage(
    buffer: Buffer,
    folder: string
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder,
            resource_type: "image",
          },
          (error, result) => {
            if (error || !result) return reject(error);
            resolve(result.secure_url);
          }
        )
        .end(buffer);
    });
  }
}
