// src/modules/local-tips/service/safety-advisory.service.ts
import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class SafetyAdvisoryService {
  private readonly logger = new Logger(SafetyAdvisoryService.name);

  async getSafetyRating(countryCode: string): Promise<string> {
    try {
      const res = await axios.get(`https://www.travel-advisory.info/api`, {
        params: { countrycode: countryCode },
      });

      const score = res.data?.data?.[countryCode?.toUpperCase()]?.advisory?.score || 0;
      const rating =
        score < 2 ? 'Generally Safe' :
        score < 3.5 ? 'Exercise Caution' :
        'High Risk';

      return rating;
    } catch (error) {
      this.logger.warn(`Failed to fetch safety rating for ${countryCode}`);
      return 'Unknown';
    }
  }
}
