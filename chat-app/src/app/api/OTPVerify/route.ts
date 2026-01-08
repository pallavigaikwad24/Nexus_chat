import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";
import { logger } from "@/lib/logger";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validationMiddleware } from "@/lib/middleware/validationMiddleware";
import { verifyOtpSchema } from "@/util/schema";
import { generateToken, setCookies } from "@/lib/cookie";

export async function verifyOtpPostHandler(req: NextRequest) {
  try {
    const { OTP, mobile, countryCode } = await req.json();
    const isDev = process.env.NODE_ENV !== "production";
    const defaultOTP = "000000";

    let approved = false;
    if (isDev && OTP === defaultOTP) {
      approved = true;
    } else {
      const client = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );

      const verificationCheck = await client.verify.v2
        .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
        .verificationChecks.create({ to: mobile, code: OTP });

      approved = verificationCheck.status === "approved";
    }

    if (!approved) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 401 });
    }

    const existingUser = await prisma.user.findFirst({
      where: countryCode ? { countryCode, mobile } : { mobile },
    });

    const res = NextResponse.json({
      user: existingUser
        ? {
            user: existingUser,
            token: generateToken(existingUser.id),
          }
        : null,
      isExistingUser: !!existingUser,
    });

    if (existingUser) setCookies(existingUser.id, res);

    return res;
  } catch (error: any) {
    logger.error({ method: req.method, url: req.url, message: error.message });
    return NextResponse.json(
      { error: "Error in OTP Verification" },
      { status: error.status }
    );
  }
}

export const POST = handlerWrapper(verifyOtpPostHandler, [
  validationMiddleware(verifyOtpSchema),
]);
