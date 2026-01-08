import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { NextRequest, NextResponse } from "next/server";

async function handleLogout(req: NextRequest) {
  try {
    req.cookies.clear();
    return NextResponse.json(
      { message: "Logged out successfully" },
      { status: 200 }
    );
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

export const POST = handlerWrapper(handleLogout, [authMiddleware]);
