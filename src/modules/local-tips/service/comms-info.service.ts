import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class CommsInfoService {
  private readonly logger = new Logger(CommsInfoService.name);

  private readonly fallbackData: Record<string, string> = {
    NG: 'MTN, Airtel, and Glo are widely available. SIM registration is required.',
    ET: 'Ethio Telecom is the main provider. Buy SIMs at airport or kiosks with ID.',
    KE: 'Safaricom and Airtel dominate. M-PESA is also widely used.',
    GH: 'MTN and Vodafone are most reliable. SIM cards are cheap and need registration.',
  };

  async getCommsInfo(countryCode: string): Promise<string> {
    const code = countryCode.toUpperCase();
    this.logger.log(`[getCommsInfo] -> started for country: ${code}`);

    const info = this.fallbackData[code] || 'No information available yet. Ask locals or check at the airport.';

    this.logger.log(`[getCommsInfo] -> resolved: ${info}`);
    return info;
  }
}
