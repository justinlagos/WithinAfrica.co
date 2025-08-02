import { Logger } from '@nestjs/common';
import { IsInt, IsString, validateSync } from 'class-validator';

import { config } from 'dotenv';
config();

class Configuration {
  private readonly logger = new Logger(Configuration.name);

  @IsString()
  readonly DATABASE_HOST = process.env.DATABASE_HOST as string;

  @IsInt()
  readonly DATABASE_PORT = Number(process.env.DATABASE_PORT);

  @IsString()
  readonly DATABASE_USER = process.env.DATABASE_USER as string;

  @IsString()
  readonly DATABASE_NAME = process.env.DATABASE_NAME as string;

  @IsString()
  readonly DATABASE_PASSWORD = process.env.DATABASE_PASSWORD as string;

  DATABASE_SYNC = true;

  @IsInt()
  readonly PORT = Number(process.env.PORT);

  @IsString()
  readonly EMAIL_USER = process.env.EMAIL_USER as string;

  @IsString()
  readonly EMAIL_PASSWORD = process.env.EMAIL_PASSWORD as string;

  @IsString()
  readonly JWT_SECRET = process.env.JWT_SECRET as string;

  @IsString()
  readonly FRONTEND_URL = process.env.FRONTEND_URL as string;

  @IsString()
  readonly REDIS_HOST = process.env.REDIS_HOST as string;

  @IsString()
  readonly REDIS_URL = process.env.REDIS_URL as string;

  @IsInt()
  readonly REDIS_PORT = Number(process.env.REDIS_PORT);

  @IsString()
  readonly FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID as string;

  @IsString()
  readonly FIREBASE_CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL as string;

  @IsString()
  readonly FIREBASE_PRIVATE_KEY = process.env.FIREBASE_PRIVATE_KEY as string;

  @IsString()
  readonly AMADEUS_BASE_URL = process.env.AMADEUS_BASE_URL as string;

  @IsString()
  readonly HOTELBEDS_BASE_URL = process.env.HOTELBEDS_BASE_URL as string;

  @IsString()
  readonly HOTELBEDS_API_KEY = process.env.HOTELBEDS_API_KEY as string;

  @IsString()
  readonly AMADEUS_CLIENT_ID = process.env.AMADEUS_CLIENT_ID as string;

  @IsString()
  readonly AMADEUS_CLIENT_SECRET = process.env.AMADEUS_CLIENT_SECRET as string;

  @IsString()
  readonly HOTELBEDS_SHARED_SECRET = process.env
    .HOTELBEDS_SHARED_SECRET as string;

  @IsString()
  readonly SHERPA_BASE_URL = process.env.SHERPA_BASE_URL as string;

  @IsString()
  readonly SHERPA_API_KEY = process.env.SHERPA_API_KEY as string;

  @IsString()
  readonly FLUXIR_BASE_URL = process.env.FLUXIR_BASE_URL as string;

  @IsString()
  readonly WEATHER_API_KEY = process.env.WEATHER_API_KEY as string;

  @IsString()
  readonly TIMEZONE_API_KEY = process.env.TIMEZONE_API_KEY as string;

  @IsString()
  readonly FRANKFURTER_API_KEY = process.env.FRANKFURTER_API_KEY as string;

  @IsString()
  readonly OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

  @IsString()
  readonly OPENAI_BASE_URL = process.env.OPENAI_BASE_URL as string;

  @IsString()
  readonly OPENTRIPMAP_API_KEY = process.env.OPENTRIPMAP_API_KEY as string;

  @IsString()
  readonly LOCAL_TIPS_REFRESH_DAYS = process.env
    .LOCAL_TIPS_REFRESH_DAYS as string;

  @IsString()
  readonly OPENTRIPMAP_BASE_URL = process.env.OPENTRIPMAP_BASE_URL as string;

  @IsString()
  readonly EXCHANGEHOST_API_KEY = process.env.EXCHANGEHOST_API_KEY as string;

  @IsString()
  readonly FLUXIR_BASE_URL_KEY = process.env.FLUXIR_BASE_URL_KEY as string;

  @IsString()
  readonly STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY as string;

  @IsString()
  readonly STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET as string;

  constructor() {
    const error = validateSync(this);

    if (!error.length) return;
    this.logger.error(`Config validation error: ${JSON.stringify(error[0])}`);
    process.exit(1);
  }
}

export const Config = new Configuration();
