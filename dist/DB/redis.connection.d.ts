export declare class RedisService {
    private readonly redis_client;
    constructor();
    handleEvent(): void;
    connect(): Promise<void>;
    setValue: ({ key, value, ttl }: {
        key: string;
        value: string;
        ttl: number;
    }) => Promise<string | null | undefined>;
    update: ({ key, value, ttl }: {
        key: string;
        value: string;
        ttl: number;
    }) => Promise<string | 0 | null | undefined>;
    getValue: (key: string) => Promise<any>;
    ttl: (key: string) => Promise<number | undefined>;
    exists: (key: string) => Promise<number | undefined>;
    expire: ({ key, ttl }: {
        key: string;
        ttl: number;
    }) => Promise<number | undefined>;
    delKey: (key: string) => Promise<number | undefined>;
    keys: (pattern: string) => Promise<string[] | undefined>;
    incr: (key: string) => Promise<number | undefined>;
}
declare const _default: RedisService;
export default _default;
//# sourceMappingURL=redis.connection.d.ts.map