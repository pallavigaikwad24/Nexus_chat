import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export const setCookies = (token: string, res: NextResponse) => {
  res.cookies.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
};

export const generateToken = (userId: string) => {
  const secretKey = process.env.JWT_SECRET!;
  const token = jwt.sign({ userId }, secretKey, {
    expiresIn: "1h",
  });
  return token;
};

export const getToken = (req: NextRequest) => {
  return req.cookies.get("token")?.value;
};
