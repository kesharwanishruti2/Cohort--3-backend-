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

// Wrong token se release karne ki koshish
const release = await releaseLock(key, "wrong-token");
console.log("Released",release)

// Check whether lock still exists
const storedToken = await redis.get(key);
console.log("Stored token:", storedToken);


// Correct token se release
const releasedCorrectly = await releaseLock(key, token3);
console.log("Correct release:", releasedCorrectly);

// Dobara lock acquire karna
const token12 = await acquireLock(key);
console.log("New token:", token12);


//TTL check karna
const ttl = await redis.ttl(key);
console.log("Lock TTL:",ttl);

await redis.quit();