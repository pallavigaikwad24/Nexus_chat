import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function handleGetUsers(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const users = await prisma.userContact.findMany({
      where: userId ? { ownerUserId: userId } : undefined,
      include: {
        linkedUser: true,
      },
    });
    return NextResponse.json(users);
  } catch (error: any) {
    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json({ error: "Error in getUser" }, { status: 500 });
  }
}
export const GET = handlerWrapper(handleGetUsers, [authMiddleware]);
