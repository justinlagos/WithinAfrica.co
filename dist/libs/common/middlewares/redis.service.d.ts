import Redis from 'ioredis';
export declare class RedisService {
    private readonly client;
    constructor(client: Redis);
    ping(): Promise<string>;
    set(key: string, value: string, ttlInSeconds?: number): Promise<void>;
    get(key: string): Promise<string | null>;
    clear(key: string): Promise<void>;
    exists(key: string): Promise<boolean>;
    clearPattern(pattern: string): Promise<void>;
    findAllKeys(pattern: string): Promise<string[]>;
    setExpirationDate(key: string, ttlInSeconds: number): Promise<void>;
    executeWithCache<T>(key: string, ttlInSeconds: number, func: () => Promise<T>): Promise<T>;
}
