import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';

@Injectable()
export class RapidApiService {
  private logger: Logger;

  constructor(
    @Inject('FALLBACK_CLIENT') private readonly axiosClient: AxiosInstance,
  ) {
    this.logger = new Logger(RapidApiService.name);
  }

  async checkEligibility(
    nationality: string,
    destination: string,
    purpose: string,
  ): Promise<any> {
    try {
      const response = await this.axiosClient.get('/visa-requirements', {
        params: { fromCountry: nationality, toCountry: destination },
      });

      // Transform response to match Sherpa format
      return this.transformEligibilityResponse(response.data, purpose);
    } catch (error) {
      this.logger.error('RapidAPI check eligibility failed', error);
      throw error;
    }
  }

  async getVisaFees(
    nationality: string,
    destination: string,
    visaType: string,
  ): Promise<any> {
    try {
      const response = await this.axiosClient.get('/fee-calculator', {
        params: { nationality, destination, type: visaType },
      });
      return response.data;
    } catch (error) {
      this.logger.error('RapidAPI get visa fees failed', error);
      throw error;
    }
  }

  async getProcessingTime(destination: string, visaType: string): Promise<any> {
    try {
      const response = await this.axiosClient.get('/processing-duration', {
        params: { country: destination, type: visaType },
      });
      return response.data;
    } catch (error) {
      this.logger.error('RapidAPI get processing time failed', error);
      throw error;
    }
  }

  private transformEligibilityResponse(data: any, purpose: string): any {
    // Implement the transformation logic based on the actual RapidAPI response format
    // This is a placeholder implementation
    let eligible = false;
    let visaType = null;
    let eVisaAvailable = false;
    let requirements = [];

    try {
      if (data.visa_required === false) {
        eligible = true;
        visaType = 'VISA_FREE';
      } else {
        eligible = true;
        // Check if e-visa is available based on the response
        eVisaAvailable = data.e_visa_available === true;
        visaType = eVisaAvailable ? 'E_VISA' : 'STANDARD_VISA';

        // Extract requirements if available
        if (data.requirements) {
          requirements = data.requirements.map((req) => ({
            title: req.title || 'Requirement',
            description: req.description || '',
            documentType: req.document_type || [],
            more: req.details || [],
          }));
        }
      }
    } catch (error) {
      this.logger.error('Error transforming RapidAPI response', error);
    }

    return {
      eligible,
      visaType,
      eVisaAvailable,
      requirements,
    };
  }
}
