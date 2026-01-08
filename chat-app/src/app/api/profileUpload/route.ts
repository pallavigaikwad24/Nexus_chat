import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import prisma from "@/lib/prisma";
import fs from "fs";
import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { logger } from "@/lib/logger";
import { generateToken, getToken, setCookies } from "@/lib/cookie";

async function postHandler(req: NextRequest) {
  try {
    const data = await req.formData();
    const file = data.get("photo") as File;

    // Function to get value from FormData safely
    const getValue = (key: string) => {
      return data.get(key) as string;
    };

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const byte = await file.arrayBuffer(); // Convert to ArrayBuffer (binary data)
    const buffer = Buffer.from(byte); // Convert to Node.js Buffer

    const uploadDir = path.join(process.cwd(), "public/profile");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const filename = `${Date.now()}-${file.name}`;
    const filePath = path.join(uploadDir, filename);

    const mobile = getValue("mobile");
    const countryCode = getValue("countryCode");

    const where = { mobile, countryCode };

    let user = await prisma.user.findFirst({ where });

    if (!user) {
      user = await prisma.user.create({
        data: {
          ...where,
          profilePicture: `/${filename}`,
          name: getValue("firstName"),
          lastName: getValue("lastName"),
        },
      });

      const isUserContactExists = await prisma.userContact.findMany({
        where: { phone: `${countryCode}-${mobile}` },
      });

      if (isUserContactExists && isUserContactExists.length > 0) {
        await prisma.userContact.updateMany({
          where: { phone: `${countryCode}-${mobile}` },
          data: { linkedUserId: user.id },
        });
      }
    }

    fs.writeFileSync(filePath, buffer);
    const fileUrl = `/${filename}`;

    const res = NextResponse.json({
      token: getToken(req),
      url: fileUrl,
      user: user,
    });
    setCookies(generateToken(user.id), res);

    logger.info({
      method: req.method,
      url: req.url,
      status: 200,
    });
    return res;
  } catch (error: any) {
    console.log("error while uploading profile:", error);

    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json(
      { error: "Error in profile upload" },
      { status: 500 }
    );
  }
}

export const POST = handlerWrapper(postHandler, [authMiddleware]);
