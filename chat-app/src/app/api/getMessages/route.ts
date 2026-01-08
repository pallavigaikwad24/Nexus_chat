import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validateQuery } from "@/lib/middleware/validationMiddleware";
import prisma from "@/lib/prisma";
// import { redisClient } from "@/lib/redis";
import { getMessagesSchema } from "@/util/schema";
import { NextRequest, NextResponse } from "next/server";

async function handleGetMessages(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const senderId = searchParams.get("senderId") as string;
    const receiverId = searchParams.get("receiverId") as string;

    const messages = await prisma.chat.findMany({
      where: {
        OR: [
          { senderId, receiverId },
          { senderId: receiverId, receiverId: senderId },
        ],
      },
      orderBy: { createdAt: "asc" },
    });

    // const val = await redisClient.get("messages");
    // console.log("val", val);
    return NextResponse.json({ messages, status: 200 });
  } catch (error: any) {
    console.log("Error:", error);
    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json(
      { error: "Error in getMessages" },
      { status: error.status }
    );
  }
}

export const GET = handlerWrapper(handleGetMessages, [
  authMiddleware,
  validateQuery(getMessagesSchema),
]);
