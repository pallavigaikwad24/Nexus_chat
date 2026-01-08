import { logger } from "@/lib/logger";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validationMiddleware } from "@/lib/middleware/validationMiddleware";
import { getTwilioClient } from "@/service/twilioConfig";
import { sendOtpSchema } from "@/util/schema";
import { NextRequest, NextResponse } from "next/server";

async function sendOtpPostHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const { mobile, countryCode } = body;

    const isDev = process.env.NODE_ENV !== "production";

    // In development, do not send real SMS. Optionally log OTP for debugging.
    if (isDev)
      return NextResponse.json(
        { data: "OTP send (dev mode)" },
        { status: 200 }
      );

    // Sends a verification OTP via Twilio Verify Service
    const client = getTwilioClient();
    await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
      .verifications.create({
        to: countryCode + mobile,
        channel: "sms",
      });

    return NextResponse.json({ data: "OTP send!" }, { status: 200 });
  } catch (error: any) {
    logger.error({ method: req.method, url: req.url, message: error.message });
    return NextResponse.json(
      { error: "Error in OTP Verification" },
      { status: error.status || 500 }
    );
  }
}

export const POST = handlerWrapper(sendOtpPostHandler, [
  validationMiddleware(sendOtpSchema),
]);
