import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { NextResponse } from "next/server";
import twilio from "twilio";

const AccessToken = twilio.jwt.AccessToken;
const VoiceGrant = AccessToken.VoiceGrant;

const handleVoiceCall = async (req: Request) => {
  try {
    const { receiverName } = await req.json();

    const voiceGrant = new VoiceGrant({
      outgoingApplicationSid: process.env.TWILIO_TWIML_APP_SID!,
      incomingAllow: true,
    });

    const token = new AccessToken(
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_API_KEY!,
      process.env.TWILIO_API_KEY_SECRET!,
      { identity: receiverName }
    );

    token.addGrant(voiceGrant);

    return NextResponse.json({ token: token.toJwt() });
  } catch (error: any) {
    logger.error({ method: req.method, url: req.url, message: error.message });
    return NextResponse.json(
      { error: "Error in Voice Calling" },
      { status: error.status || 500 }
    );
  }
};

export const GET = handlerWrapper(handleVoiceCall, [authMiddleware]);
