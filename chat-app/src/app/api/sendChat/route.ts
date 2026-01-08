import { logger } from "@/lib/logger";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { pubnubInstance } from "@/lib/pubnubServer";
import { checkScamLink } from "@/util/checkScamLink";

async function handleSendChat(req: NextRequest) {
  try {
    const body = await req.json();

    const { message, messageType, receiverId, senderId, channel } = body as {
      message: string;
      messageType: string;
      receiverId: string;
      senderId: string;
      channel: string;
    };

    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

    const urlFilter = message.split(urlRegex);
    const url = urlFilter.find((part) => part.match(urlRegex));
    const result = url ? await checkScamLink(url) : undefined;

    const newChat = await prisma.chat.create({
      data: {
        content: {
          text: message,
          type: messageType,
          isSafe: result ? result.isSafe : null,
        },
        receiverId,
        senderId,
      },
    });

    const pubnubPayload = {
      ...newChat,
      content: JSON.stringify({
        text: message,
        type: messageType,
        isSafe: result ? result.isSafe : null,
      }),
      id: newChat.id,
      createdAt: newChat.createdAt.toISOString(),
    };

    pubnubInstance.publish({
      channel,
      message: pubnubPayload,
    });

    return NextResponse.json({ newChat, status: 200 });
  } catch (error: any) {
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

export const POST = handlerWrapper(handleSendChat, [authMiddleware]);
