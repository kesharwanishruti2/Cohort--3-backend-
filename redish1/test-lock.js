import redis from "./config/redis.js";
import { acquireLock, releaseLock } from "./utils/lock.js";

const key = "post:123:lock";

const token1 = await acquireLock(key);
console.log("Token 1:", token1);

const token2 = await acquireLock(key);
console.log("Token 2:", token2);

const released = await releaseLock(key, token1);
console.log("Released:", released);

const token3 = await acquireLock(key);
console.log("Token 3:", token3);

await redis.quit();