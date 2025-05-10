// src/modules/local-tips/service/comms-info.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class CommsInfoService {
  private readonly fallbackData: Record<string, string> = {
    NG: 'MTN, Airtel, and Glo are widely available. SIM registration is required.',
    ET: 'Ethio Telecom is the main provider. Buy SIMs at airport or kiosks with ID.',
    KE: 'Safaricom and Airtel dominate. M-PESA is also widely used.',
    GH: 'MTN and Vodafone are most reliable. SIM cards are cheap and need registration.',
  };

  async getCommsInfo(countryCode: string): Promise<string> {
    return this.fallbackData[countryCode.toUpperCase()] || 'No information available yet. Ask locals or check at the airport.';
  }
}
