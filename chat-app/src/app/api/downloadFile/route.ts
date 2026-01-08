import { NextRequest, NextResponse } from "next/server";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";

async function downloadHandler(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const fileUrl = searchParams.get("url");
  const fileName = searchParams.get("name");

  if (!fileUrl || !fileName) {
    return NextResponse.json(
      { message: "Missing file information" },
      { status: 400 }
    );
  }

  // Fetch file from Cloudinary
  const response = await fetch(fileUrl);

  if (!response.ok) {
    return NextResponse.json(
      { message: "Failed to fetch file" },
      { status: 500 }
    );
  }

  const buffer = await response.arrayBuffer();

  // Return the file as a downloadable response
  return new NextResponse(buffer, {
    headers: {
      "Content-Type":
        response.headers.get("content-type") || "application/octet-stream", // This is arbitrary binary data. Don’t try to render it. Just download it.
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Length": buffer.byteLength.toString(),
    },
  });
}

export const GET = handlerWrapper(downloadHandler, [authMiddleware]);
