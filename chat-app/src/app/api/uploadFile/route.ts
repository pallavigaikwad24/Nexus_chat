import cloudinary from "@/lib/cloudinary";
import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validationMiddleware } from "@/lib/middleware/validationMiddleware";
import { fileUploadSchema } from "@/util/schema";
import { NextRequest, NextResponse } from "next/server";

async function handleFileUploadPost(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json(
        { message: "No file provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const isImage = file.type.startsWith("image/");

    const result: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "nextjs_uploads",
            resource_type: isImage ? "image" : "raw",
            public_id: `${Date.now()}-${file.name.split(".")[0]}`,
          },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          }
        )
        .end(buffer);
    });
    const responseResult = {
      url: result.secure_url,
      publicId: result.public_id,
      name: file.name,
      size: file.size,
      type: file.type,
      resourceType: isImage ? "image" : "raw",
    };
    return NextResponse.json({ result: responseResult, status: 200 });
  } catch (error: any) {
    console.log("Erro backend 51::", error);

    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json(
      { error: error.message },
      { status: error.status || 500 }
    );
  }
}

export const POST = handlerWrapper(handleFileUploadPost, [
  authMiddleware,
  validationMiddleware(fileUploadSchema, "file"),
]);
