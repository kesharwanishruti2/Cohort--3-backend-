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

// Wait for 11 seconds
await new Promise(resolve =>setTimeout(resolve,11000));

//check whether  lock still exist
const afterExpiry = await redis.get(key);
console.log("afterExpiry",afterExpiry) 

//ye vala isliye le rahe hai ki agar a lock expire hua toa b le le ga 
// lekin agar a vapas aye toa vo kya karega check kare ga token same to delete kar dega but aga  nahi mile toa vo 
// b ko rakhe ga  or b ka token safe rahe ga 


// Request A acquires lock
const tokenA = await acquireLock(key)
console.log("Request A token:", tokenA)

// A ka lock expire hone ka wait 
await new Promise(resolve =>setTimeout(resolve,11000))

// Request B acquires same lock
const tokenB = await  acquireLock(key)
console.log("Request B token:", tokenB)

//Iske baad Request A ko apne purane token se releaseLock() call karwana hai.


// Request A tries to release using its old token
const releaseA = await releaseLock(key , tokenA)
console.log("Request A release:", releaseA);


// Check whose token is currently stored
const currentToken = await redis.get(key);
console.log("current owner token:",currentToken)

// Request B releases its own lock
const releaseB = await releaseLock(key , tokenB)
console.log("Request B release:", releaseB);

// Check Redis key
const finalToken = await redis.get(key);
console.log("final stored token",finalToken)
await redis.quit();