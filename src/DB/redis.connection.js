
import { createClient } from "redis";
 export const client = createClient({
  url:"rediss://default:gQAAAAAAAWdJAAIncDJhYmIwZTc3NTRmMjc0MTg2OTYwN2U2OTE2MGIyOGZmN3AyOTE5Nzc@quick-baboon-91977.upstash.io:6379",
});

export async function redisConnect() {
  try {
    console.log("Connecting to Redis...");
    
    await client.connect();

    console.log(" Redis connected successfully");
  } catch (err) {
    console.log(" Redis failed to connect:", err);
  }
};

