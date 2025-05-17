import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  constructor(@Inject('REDIS_CLIENT') private readonly client: Redis) {}

  async ping(): Promise<string> {
    try {
      return await this.client.ping();
    } catch (error) {
      console.error('Error pinging Redis:', error);
      throw error;
    }
  }

  async set(key: string, value: string, ttlInSeconds?: number): Promise<void> {
    try {
      if (ttlInSeconds) {
        await this.client.set(key, value, 'EX', ttlInSeconds);
      } else {
        await this.client.set(key, value);
      }
    } catch (error) {
      console.error('Error setting key in Redis:', error);
      throw error;
    }
  }

  async get(key: string): Promise<string | null> {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Error getting key from Redis:', error);
      throw error;
    }
  }

  async clear(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (error) {
      console.error('Error clearing key in Redis:', error);
      throw error;
    }
  }

  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result > 0;
    } catch (error) {
      console.error('Error checking existence of key in Redis:', error);
      throw error;
    }
  }

  async clearPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.findAllKeys(pattern);
      if (keys.length > 0) {
        await this.client.del(keys);
      }
    } catch (error) {
      console.error('Error clearing keys by pattern in Redis:', error);
      throw error;
    }
  }

  async findAllKeys(pattern: string): Promise<string[]> {
    try {
      const keys: string[] = [];
      let cursor = '0';
      do {
        const [nextCursor, foundKeys] = await this.client.scan(
          cursor,
          'MATCH',
          pattern,
        );
        cursor = nextCursor;
        keys.push(...foundKeys);
      } while (cursor !== '0');
      return keys;
    } catch (error) {
      console.error('Error finding keys in Redis:', error);
      throw error;
    }
  }

  async setExpirationDate(key: string, ttlInSeconds: number): Promise<void> {
    try {
      await this.client.expire(key, ttlInSeconds);
    } catch (error) {
      console.error('Error setting expiration for key in Redis:', error);
      throw error;
    }
  }

  async executeWithCache<T>(
    key: string,
    ttlInSeconds: number,
    func: () => Promise<T>,
  ): Promise<T> {
    const cachedValue = await this.get(key);
    if (cachedValue) {
      return JSON.parse(cachedValue) as T;
    }

    const result = await func();
    await this.set(key, JSON.stringify(result), ttlInSeconds);
    return result;
  }
}
