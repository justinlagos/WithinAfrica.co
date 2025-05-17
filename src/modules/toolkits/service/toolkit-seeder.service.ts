import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService } from 'src/libs/common/middlewares/redis.service';
import { ToolkitRepository } from 'src/modules/toolkits/repository/toolkit.repository';
import { ToolkitDataPopulator } from 'src/modules/toolkits/service/toolkit-data-populator.service';

@Injectable()
export class ToolkitSeederService {
  private readonly logger = new Logger(ToolkitSeederService.name);

  // List of countries to seed with their ISO codes
  private readonly countries = [
    { code: 'ZA', name: 'South Africa' },
    { code: 'NG', name: 'Nigeria' },
    { code: 'EG', name: 'Egypt' },
    { code: 'KE', name: 'Kenya' },
    { code: 'GH', name: 'Ghana' },
    { code: 'DZ', name: 'Algeria' },
    { code: 'MA', name: 'Morocco' },
    { code: 'ET', name: 'Ethiopia' },
    { code: 'TZ', name: 'Tanzania' },
    { code: 'UG', name: 'Uganda' },
    { code: 'SN', name: 'Senegal' },
    { code: 'CI', name: 'Ivory Coast' },
    { code: 'ZM', name: 'Zambia' },
    { code: 'ZW', name: 'Zimbabwe' },
    { code: 'BW', name: 'Botswana' },
    { code: 'NA', name: 'Namibia' },
    { code: 'MW', name: 'Malawi' },
    { code: 'RW', name: 'Rwanda' },
    { code: 'CM', name: 'Cameroon' },
    { code: 'SD', name: 'Sudan' },
  ];

  // Redis config
  private readonly TOOLKIT_CACHE_PREFIX = 'toolkit:';
  private readonly CACHE_TTL = 86400 * 30; // 30 days in seconds

  constructor(
    private readonly toolkitDataPopulator: ToolkitDataPopulator,
    private readonly redisService: RedisService,
    private readonly configService: ConfigService,
    @Inject() private readonly toolkitRepository: ToolkitRepository,
  ) {}

  /**
   * Seed the database with toolkit data for multiple countries
   * and set up Redis caching for the data
   */
  async seedToolkitData(): Promise<void> {
    this.logger.log('Starting toolkit seeding process for multiple countries');

    // Get concurrency limit from config or default to 2
    const concurrencyLimit = this.configService.get<number>(
      'TOOLKIT_SEEDER_CONCURRENCY',
      2,
    );

    // Process countries in batches to control concurrency
    for (let i = 0; i < this.countries.length; i += concurrencyLimit) {
      const batch = this.countries.slice(i, i + concurrencyLimit);

      this.logger.log(
        `Processing batch ${i / concurrencyLimit + 1} with ${batch.length} countries`,
      );

      // Process countries in current batch concurrently
      await Promise.all(
        batch.map(async (country) => {
          try {
            // Check if data already exists in the cache
            const cacheKey = this.TOOLKIT_CACHE_PREFIX + country.code;
            const cachedData = await this.redisService.get(cacheKey);

            if (cachedData) {
              this.logger.log(
                `Skipping ${country.name} (${country.code}) as it already exists in the cache.`,
              );
              return;
            }

            // Check if data already exists in the database
            const existingToolkit = await this.toolkitRepository.existByCountry(
              country.name,
            );

            if (existingToolkit) {
              this.logger.log(
                `Skipping ${country.name} (${country.code}) as it already exists in the database.`,
              );
              return;
            }

            // Populate toolkit data for current country
            const toolkit =
              await this.toolkitDataPopulator.populateCountryToolkit(
                country.code,
                country.name,
              );

            await this.toolkitRepository.save(toolkit);

            // Cache the toolkit data in Redis
            await this.cacheToolkitData(country.code, toolkit);

            this.logger.log(
              `Successfully seeded and cached toolkit for ${country.name} (${country.code})`,
            );
          } catch (error) {
            this.logger.error(
              `Failed to seed toolkit for ${country.name} (${country.code}): ${error.message}`,
              error.stack,
            );
          }
        }),
      );

      // Add a small delay between batches to avoid rate limiting with OpenAI
      if (i + concurrencyLimit < this.countries.length) {
        const delayMs = this.configService.get<number>(
          'TOOLKIT_SEEDER_BATCH_DELAY_MS',
          10000,
        );
        this.logger.log(`Waiting ${delayMs}ms before processing next batch...`);
        await this.delay(delayMs);
      }
    }

    this.logger.log('Completed toolkit seeding process');
  }

  /**
   * Cache toolkit data in Redis
   */
  private async cacheToolkitData(
    countryCode: string,
    toolkitData: any,
  ): Promise<void> {
    try {
      // Cache the full toolkit
      const cacheKey = this.TOOLKIT_CACHE_PREFIX + countryCode;
      await this.redisService.set(
        cacheKey,
        JSON.stringify(toolkitData),
        this.CACHE_TTL,
      );

      // Cache individual sections for faster partial retrieval
      if (toolkitData.sections && Array.isArray(toolkitData.sections)) {
        await Promise.all(
          toolkitData.sections.map(async (section) => {
            const sectionCacheKey = `${this.TOOLKIT_CACHE_PREFIX}${countryCode}:section:${section.category}`;
            await this.redisService.set(
              sectionCacheKey,
              JSON.stringify(section),
              this.CACHE_TTL,
            );
          }),
        );
      }

      this.logger.log(`Cached toolkit data for ${countryCode} in Redis`);
    } catch (error) {
      this.logger.error(
        `Error caching toolkit data for ${countryCode}: ${error.message}`,
      );
      // Continue execution even if caching fails
    }
  }

  /**
   * Helper method to create a delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
