import redis from "../config/redis.js"
import crypto from "crypto"

export  async function acquireLock(key) {
    const token = crypto.randomUUID();
    const result = await redis.set(
        key,
        token,
        "EX",
        10,
        "NX"
    );
    if(result === "OK"){
        return token 
    }
    return null;
    
}

export async function releaseLock(key, token){
    //  const storedToken = await redis.get(key);
    //  if(storedToken === token){
    //     await redis.del(key)
    //     return true
    //  }
    //  return false ;
     const script = `
    if redis.call("GET", KEYS[1]) == ARGV[1] then
        return redis.call("DEL", KEYS[1])
    else
        return 0
    end

`;
   return await redis.eval(script, 1, key, token);
}
