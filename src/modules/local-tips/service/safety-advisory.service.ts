import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SafetyAdvisoryService {
  private readonly logger = new Logger(SafetyAdvisoryService.name);

  async getSafetyRating(countryCode: string): Promise<string> {
    this.logger.log(`[getSafetyRating] -> started for country: ${countryCode}`);

    try {
      const response = await axios.get('https://www.travel-advisory.info/api', {
        params: { countrycode: countryCode },
      });

      const score = response.data?.data?.[countryCode.toUpperCase()]?.advisory?.score ?? 0;

      const rating =
        score < 2 ? 'Generally Safe' :
        score < 3.5 ? 'Exercise Caution' :
        'High Risk';

      this.logger.log(`[getSafetyRating] -> completed for ${countryCode} | score: ${score}, rating: ${rating}`);
      return rating;
    } catch (error: any) {
      this.logger.error(`[getSafetyRating] -> failed for ${countryCode}: ${error.message}`);
      return 'Unknown';
    }
  }
}
