import "dotenv/config";
import Redis from "ioredis";


const redis = new Redis({
    host: "127.0.0.1",
    port: 6379,
    password: process.env.REDIS_PASSWORD,
});
redis.on("connect", () => {
    console.log("Redis connected");
});

redis.on("error", (err) => {
    console.log("Redis error:", err.message);
});
const response = await redis.ping();

console.log(response);

export default redis