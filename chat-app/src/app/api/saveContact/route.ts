import { logger } from "@/lib/logger";
import { authMiddleware } from "@/lib/middleware/auth";
import { handlerWrapper } from "@/lib/middleware/handlerWrapper";
import { validationMiddleware } from "@/lib/middleware/validationMiddleware";
import prisma from "@/lib/prisma";
import { newContactSchema } from "@/util/schema";
import { NextRequest, NextResponse } from "next/server";

const handleSaveContactPost = async (req: NextRequest) => {
  try {
    const { ownerUserId, name, mobile, countryCode } = await req.json();

    const isUserExists = await prisma.user.findFirst({
      where: { countryCode, mobile },
    });

    const newContact = await prisma.userContact.create({
      data: {
        ownerUserId,
        phone: `${countryCode}-${mobile}`,
        name,
        linkedUserId: isUserExists ? isUserExists.id : null,
      },
    });

    return NextResponse.json(
      { data: newContact, isUserExists: isUserExists ? isUserExists : null },
      { status: 200 }
    );
  } catch (error: any) {
    logger.error({
      method: req.method,
      url: req.url,
      message: error.message,
    });
    return NextResponse.json(
      { error: error.message },
      { status: error.status || 500 }
    );
  }
};

export const POST = handlerWrapper(handleSaveContactPost, [
  authMiddleware,
  validationMiddleware(newContactSchema),
]);
