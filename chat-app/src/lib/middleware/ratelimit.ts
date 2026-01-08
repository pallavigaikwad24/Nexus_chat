// import { redisClient } from "@/lib/redis";

// export async function rateLimit(ip: string, limit = 100, windowSeconds = 60) {
//   const key = `rate:${ip}`;

//   // Increment request count
//   const requests = await redisClient.incr(key);


//   // First request → set expiry
//   if (requests === 1) {
//     await redisClient.expire(key, windowSeconds);
//   }

//   // Determine if limit exceeded
//   const ttl = await redisClient.ttl(key); // seconds left before reset
//   const remaining = Math.max(0, limit - requests);

//   const limited = requests > limit;

//   return { limited, remaining, ttl, count: requests };
// }
