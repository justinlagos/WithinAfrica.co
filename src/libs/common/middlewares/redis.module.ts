import { Config } from 'src/config';
import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';
import { RedisController } from './redisc.controller';
import { RedisService } from './redis.service';

@Global()
@Module({
  controllers: [RedisController],
  providers: [
    RedisService,
    {
      provide: 'REDIS_CLIENT',
      useFactory: () => {
        const redisUrl = Config.REDIS_URL || 'redis://localhost:6379';
        const client = new Redis(redisUrl);

        client.on('error', (err) => {
          console.error('[Redis Error]', err.message || err);
        });

        return client;
      },
    },
  ],
  exports: ['REDIS_CLIENT'],
})
export class RedisModule {}
