// import { redisClient } from "@/lib/redis";

// /**
//  * Save any value in Redis cache.
//  * @param key - The cache key.
//  * @param value - Data to cache (string, number, or object).
//  * @param ttlSeconds - Optional expiry time in seconds.
//  */
// export async function setCache<T>(
//   key: string,
//   value: T,
//   ttlSeconds?: number
// ): Promise<void> {
//   try {
//     const data = typeof value === "string" ? value : JSON.stringify(value);

//     if (ttlSeconds && ttlSeconds > 0) {
//       await redisClient.set(key, data, { EX: ttlSeconds });
//     } else {
//       await redisClient.set(key, data);
//     }

//     console.log(`Cached key: ${key}`);
//   } catch (err) {
//     console.error(`Redis setCache error for ${key}:`, err);
//   }
// }

// /**
//  * Retrieve a value from Redis cache.
//  * @param key - The cache key.
//  * @returns Parsed object or string, or null if not found.
//  */
// export async function getCache<T>(key: string): Promise<T | string | null> {
//   try {
//     const value = await redisClient.get(key);
//     if (!value) return null;

//     try {
//       // Try to parse JSON — if fails, it's plain string
//       return JSON.parse(value) as T;
//     } catch {
//       return value;
//     }
//   } catch (err) {
//     console.error(`Redis getCache error for ${key}:`, err);
//     return null;
//   }
// }

// /**
//  * Delete a cache entry.
//  */
// export async function delCache(key: string): Promise<void> {
//   try {
//     await redisClient.del(key);
//     console.log(`Deleted cache key: ${key}`);
//   } catch (err) {
//     console.error(`Redis delCache error for ${key}:`, err);
//   }
// }
