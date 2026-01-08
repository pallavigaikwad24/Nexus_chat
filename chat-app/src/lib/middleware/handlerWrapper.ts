import { NextRequest, NextResponse } from "next/server";

type Handler = (req: NextRequest) => Promise<NextResponse> | NextResponse;
type Middleware = (
  req: NextRequest
) => NextResponse | void | Promise<NextResponse | void>;

// wrapper function to apply multiple middlewares to a handler
export function handlerWrapper(handler: Handler, middlewares: Middleware[]) {
  return async (req: NextRequest): Promise<NextResponse> => {
    for (let middleware of middlewares) {
      const result = await middleware(req);
      if (result instanceof NextResponse) {
        return result;
      }
    }
    const res = await handler(req);
    return res instanceof NextResponse ? res : NextResponse.json(res as any);
  };
}
