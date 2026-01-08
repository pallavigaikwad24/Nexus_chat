import pino from "pino";

const isDev = process.env.NODE_ENV !== "production";
const isWorker = !!process.env.NEXT_RUNTIME;

export const logger = pino({
  transport:
    isDev && !isWorker
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        }
      : undefined,
  level: isDev ? "debug" : "info",
});
