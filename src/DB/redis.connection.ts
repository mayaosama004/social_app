
import { createClient, type RedisClientType } from "redis";

export class RedisService {

    private readonly redis_client: RedisClientType;

    constructor() {
        this.redis_client = createClient({
            url: "redis://default:Oy61ioSoxYzcmmDItXv7XzdjVunypIrL@yam-dahlia-desire-45275.db.redis.io:10719"
        });
        this.handleEvent()
    }


    handleEvent(){
        this.redis_client.on("error",(error)=>{
                console.log(`redis error${error.message}`);
                
        })
    }

    async connect() {
        await this.redis_client.connect();
        console.log("Redis connected Successfully");
    }
    setValue = async ({ key, value, ttl }: { key: string; value: string; ttl: number }) => {
    try {
        value = typeof value == "string" ? value : JSON.stringify(value);
        return ttl
        ? await this.redis_client.set(key, value, { EX: ttl })
        : await this.redis_client.set(key, value);
    } catch (error) {
        console.log(error, "\n fail to setValue redis");
    }
};

    update = async ({ key, value, ttl }: { key: string; value: string; ttl: number }) => {
    try {
        if (!await this.redis_client.exists(key)) return 0;
        return ttl
        ? await this.redis_client.set(key, value, { EX: ttl })
        : await this.redis_client.set(key, value);
    } catch (error) {
        console.log(error, "\n fail to update redis");
    }
};

    getValue = async (key: string) => {
    try {
        try {
        return JSON.parse(await this.redis_client.get(key) as string);
        } catch (error) {
        return await this.redis_client.get(key);
        }
    } catch (error) {
    console.log(error, "\n fail to getValue redis");
    }
};

    ttl = async (key: string) => {
    try {
        return await this.redis_client.ttl(key);
    } catch (error) {
        console.log(error, "\n fail to ttl redis");
    }
};

    exists = async (key: string) => {
    try {
        return await this.redis_client.exists(key);
    } catch (error) {
        console.log(error, "\n fail to exists redis");
    }
};

    expire = async ({ key, ttl }: { key: string; ttl: number }) => {
    try {
        return await this.redis_client.expire(key, ttl);
    } catch (error) {
        console.log(error, "\n fail to expire redis");
    }
};

    delKey = async (key: string) => {
    try {
        if (!key?.length) return 0;
        return await this.redis_client.del(key);
    } catch (error) {
        console.log(error, "\n fail to del redis");
    }
};

    keys = async (pattern: string) => {
    try {
        return await this.redis_client.keys(`${pattern}*`);
    } catch (error) {
        console.log(error, "\n fail to del redis");
    }
};

    incr = async (key: string) => {
    try {
        return await this.redis_client.incr(key);
    } catch (error) {
        console.log(error, "\n fail to incr redis");
    }
};
}


export default new RedisService();
