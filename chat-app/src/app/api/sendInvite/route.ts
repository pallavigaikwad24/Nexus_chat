import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validationMiddleware } from "@/lib/middleware/validationMiddleware";
import { getTwilioClient } from "@/service/twilioConfig";
import { newContactSchema } from "@/util/schema";
import { NextRequest, NextResponse } from "next/server";

const handleSendInvitePost = async (req: NextRequest) => {
  try {
    const { name, mobile, countryCode } = await req.json();

    const inviteUrl = `${process.env.NEXT_PUBLIC_APP_URL}/login`;
    const to = `${countryCode}${mobile}`;
    const body = `${name} invited you to join a chat. Tap the link to get started: ${inviteUrl}`;

    if (process.env.NODE_ENV === "production") {
      const client = getTwilioClient();

      await client.messages.create({
        from: process.env.TWILIO_PHONE_NUMBER!,
        to,
        body,
      });
    } else {
      return NextResponse.json(
        { message: "Skip invite in Dev mode!" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Invite sent successfully!" },
      { status: 200 }
    );
  } catch (error: any) {
    logger.error({ method: req.method, url: req.url, message: error.message });
    return NextResponse.json(
      { error: "Error in OTP Verification" },
      { status: error.status || 500 }
    );
  }
};

export const POST = handlerWrapper(handleSendInvitePost, [
  authMiddleware,
  validationMiddleware(newContactSchema),
]);
