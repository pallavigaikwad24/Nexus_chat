// // src/lib/redis.ts
// import { createClient, RedisClientType } from "redis";

// declare global {
//   // Prevent TS errors on global
//   // eslint-disable-next-line no-var
//   var _redisClient: RedisClientType | undefined;
// }

// const REDIS_URL = process.env.REDIS_URL ?? "redis://127.0.0.1:6379";

// // Reuse existing client during hot reload
// export const redisClient: RedisClientType =
//   global._redisClient || createClient({ url: REDIS_URL });

// if (!global._redisClient) {
//   global._redisClient = redisClient;

//   (async () => {
//     try {
//       if (!redisClient.isOpen) {
//         await redisClient.connect();
//         console.log("✅ Redis connected successfully!");
//       }
//     } catch (error) {
//       console.error("❌ Redis connection error:", error);
//     }
//   })();
// }
