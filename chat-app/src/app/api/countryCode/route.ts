import { logger } from "@/lib/logger";
// import { rateLimit } from "@/lib/middleware/ratelimit";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const ipAddress = req.headers.get("x-forwarded-for") || "localhost";

    // const { limited, ttl } = await rateLimit(ipAddress, 5, 60);

    // if (limited) {
    //   return NextResponse.json(
    //     { message: `Too many submissions. Try again in ${ttl}s.` },
    //     { status: 429 }
    //   );
    // }

    const countryCodeInfo = await prisma.countryCode.findMany();

    logger.info({ method: req.method, url: req.url });
    return NextResponse.json({ countryCodeInfo, status: 200 });
  } catch (error: any) {
    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json({
      error: "Error in getting country code",
      status: 500,
    });
  }
}
