import { createClient } from "redis";
import { config } from "dotenv";

config();

const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("connect", () => {
  console.log("redis connected");
});
redisClient.on("error", (error) => {
  console.error("redis failed", error);
});

redisClient.connect();

export default redisClient;
