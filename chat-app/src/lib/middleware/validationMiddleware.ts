import { NextRequest, NextResponse } from "next/server";
import * as yup from "yup";

export function validationMiddleware(
  yupSchema: yup.AnyObjectSchema,
  type: string = ""
) {
  return async (req: NextRequest) => {
    try {
      if (type == "file") {
        const formData = await req.clone().formData();
        const file = formData.get("file") as File;
        await yupSchema.validate({ file }, { abortEarly: false });
        return;
      }
      const data = await req.clone().json();
      await yupSchema.validate(data, { abortEarly: false });
      return;
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        return NextResponse.json({ error: err.errors }, { status: 403 });
      }
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }
  };
}

// Query param Validation.ts
export function validateQuery(yupSchema: yup.AnyObjectSchema) {
  return async (req: NextRequest) => {
    try {
      const query = Object.fromEntries(req.nextUrl.searchParams.entries());
      await yupSchema.validate(query, { abortEarly: false });
      return;
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        return NextResponse.json({ error: err.errors }, { status: 403 });
      }
      return NextResponse.json(
        { error: "Invalid query parameters" },
        { status: 400 }
      );
    }
  };
}
