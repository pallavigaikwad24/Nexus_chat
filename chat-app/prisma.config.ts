import path from "node:path";
import type { PrismaConfig } from "prisma";
import { config as dotenvConfig } from "dotenv";
dotenvConfig();

export default {
  schema: path.join("prisma"),
} satisfies PrismaConfig;
