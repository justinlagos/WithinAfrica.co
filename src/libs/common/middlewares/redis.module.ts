import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';
import { Config } from 'src/config';

@Global()
@Module({
  providers: [
    {
      provide: 'REDIS_CLIENT',
      useFactory: () => {
        return new Redis({
          host: Config.REDIS_HOST || 'localhost',
          port: Config.REDIS_PORT || 6379,
          password: process.env.REDIS_PASSWORD || undefined,
          db: 0,
        });
      },
    },
  ],
  exports: ['REDIS_CLIENT'],
})
export class RedisModule {}
