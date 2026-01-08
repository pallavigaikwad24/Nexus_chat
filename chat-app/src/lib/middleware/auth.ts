import { NextRequest, NextResponse } from "next/server";

export function authMiddleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  const publicPaths = ["/api/sendOtp", "/api/OTPVerify", "/api/profileUpload"];
  const isPublic = publicPaths.some((path) =>
    req.nextUrl.pathname.startsWith(path)
  );

  if (!token && !isPublic) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return;
}
