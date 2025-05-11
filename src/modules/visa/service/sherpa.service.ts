import { Config } from 'src/config';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';

@Injectable()
export class SherpaApiService {
  private logger: Logger;

  constructor(
    @Inject('PRIMARY_CLIENT') private readonly axiosClient: AxiosInstance,
  ) {
    this.logger = new Logger(SherpaApiService.name);
  }

  async checkEligibility(
    nationality: string,
    destination: string,
    purpose: string,
    origin?: string,
    type?: string,
    currency?: string,
    locale?: string,
  ): Promise<any> {
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    try {
      // Create the payload with the structure that works
      const payload = {
        data: {
          type: 'TRIP',
          attributes: {
            traveller: {
              passports: [nationality],
              travelPurposes: [purpose.toUpperCase()],
              // Add vaccinations if needed (optional)
              vaccinations: [{ type: 'COVID_19', status: 'NOT_VACCINATED' }],
            },
            locale: locale || 'en-US',
            currency: currency || 'USD',
            travelNodes: [
              {
                type: 'ORIGIN',
                departure: {
                  date: formattedDate,
                  time: '00:00',
                },
                locationCode: origin || nationality,
              },
              {
                type: 'DESTINATION',
                arrival: {
                  date: formattedDate,
                  time: '00:00',
                },
                locationCode: destination,
              },
            ],
          },
        },
      };

      // Log the request for debugging
      this.logger.debug('Sending request to Sherpa API:', {
        url: '/v3/trips',
        payload: JSON.stringify(payload),
        params: {
          include: 'restriction,procedure',
          key: Config.SHERPA_API_KEY,
          affiliateId: 'sherpa',
        },
      });

      const response = await this.axiosClient.post('/v3/trips', payload, {
        params: {
          include: 'restriction,procedure',
          key: Config.SHERPA_API_KEY,
          affiliateId: 'sherpa',
        },
      });

      // Log successful response (headers and status only)
      this.logger.debug('Sherpa API response received:', {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });

      return this.extractVisaRequirements(response.data);
    } catch (error) {
      this.logger.error('Sherpa API check eligibility failed', error);

      // Log more detailed error information if available
      if (error.response?.data) {
        this.logger.error(
          'Error response data:',
          JSON.stringify(error.response.data, null, 2),
        );
      }

      throw error;
    }
  }

  async getVisaRequirements(
    nationality: string,
    destination: string,
    purpose: string = 'TOURISM',
  ): Promise<any> {
    try {
      const eligibilityData = await this.checkEligibility(
        nationality,
        destination,
        purpose,
      );

      // Return a more structured response for visa requirements
      return {
        nationality,
        destination,
        requirements: eligibilityData.requirements || [],
        additionalRequirements: eligibilityData.additionalRequirements || [],
        visaType: eligibilityData.visaType,
        eligible: eligibilityData.eligible,
        headline: eligibilityData.travelInfo?.headline || '',
      };
    } catch (error) {
      this.logger.error('Sherpa API get visa requirements failed', error);
      throw error;
    }
  }

  async getVisaFees(
    nationality: string,
    destination: string,
    visaType: string,
  ): Promise<any> {
    try {
      const requirementsData = await this.getVisaRequirements(
        nationality,
        destination,
      );

      // Look for fee information in the requirements
      const feeInfo = this.extractFeeInformation(requirementsData, visaType);

      return {
        nationality,
        destination,
        visaType,
        fees: feeInfo,
      };
    } catch (error) {
      this.logger.error('Sherpa API get visa fees failed', error);
      throw error;
    }
  }

  private extractFeeInformation(requirementsData: any, visaType: string): any {
    const allRequirements = [
      ...(requirementsData.requirements || []),
      ...(requirementsData.additionalRequirements || []),
    ];

    const feeRequirement = allRequirements.find(
      (req) =>
        (req.description &&
          (req.description.toLowerCase().includes('fee') ||
            req.description.toLowerCase().includes('cost') ||
            req.description.toLowerCase().includes('price'))) ||
        (req.title &&
          (req.title.toLowerCase().includes('fee') ||
            req.title.toLowerCase().includes('cost') ||
            req.title.toLowerCase().includes('price'))),
    );

    if (feeRequirement) {
      return {
        description: feeRequirement.description,
        details: feeRequirement.more || [],
        sources: feeRequirement.sources || [],
      };
    }

    return {
      description:
        'Fee information not available. Please check with the embassy or consulate for current fees.',
      details: [
        'Visa fees vary by nationality, visa type, and processing time.',
        'Additional service fees may apply when using visa agencies or consular services.',
      ],
      estimated: {
        standard: { amount: 80, currency: 'EUR' },
        express: { amount: 120, currency: 'EUR' },
      },
      disclaimer:
        'The estimated fees are approximate and may not reflect current pricing.',
    };
  }

  async getProcessingTime(destination: string, visaType: string): Promise<any> {
    try {
      // Try to find processing time information in the descriptions
      const eligibilityData = await this.checkEligibility(
        'USA', // Use a common nationality as default
        destination,
        'TOURISM',
      );

      console.log(
        'Eligibility Data for Processing Time:',
        JSON.stringify(eligibilityData, null, 2),
      );
      // Extract processing time info from requirements
      const processingTimeInfo = this.extractProcessingTimeInfo(
        eligibilityData.requirements,
        eligibilityData.additionalRequirements,
        visaType,
      );

      return {
        destination,
        visaType,
        processingTimes: processingTimeInfo,
      };
    } catch (error) {
      this.logger.error('Sherpa API get processing time failed', error);
      throw error;
    }
  }

  private extractProcessingTimeInfo(
    requirements = [],
    additionalRequirements = [],
    visaType: string,
  ): any {
    // Combine all requirements
    const allRequirements = [...requirements, ...additionalRequirements];

    // Find any requirement that mentions processing time
    const processingReq = allRequirements.find(
      (req) =>
        (req.description &&
          (req.description.toLowerCase().includes('processing time') ||
            req.description.toLowerCase().includes('waiting time') ||
            req.description.toLowerCase().includes('processing period'))) ||
        (req.title &&
          (req.title.toLowerCase().includes('processing time') ||
            req.title.toLowerCase().includes('waiting time'))),
    );

    if (processingReq) {
      return {
        description: processingReq.description,
        details: processingReq.more || [],
        sources: processingReq.sources || [],
      };
    }

    // Default processing times if not found
    return {
      description:
        'Processing time information not available. Please check with the embassy or consulate for current processing times.',
      details: [
        'Visa processing times vary by nationality, visa type, and time of year.',
        'Processing may take longer during peak travel seasons.',
      ],
      estimated: {
        standard: '10-15 business days',
        express: '3-5 business days',
        urgent: '24-48 hours (if available)',
      },
      disclaimer:
        'The estimated processing times are approximate and may not reflect current wait times.',
    };
  }

  private extractVisaRequirements(sherpaResponse: any): any {
    let result = {
      eligible: false,
      visaType: null,
      eVisaAvailable: false,
      requirements: [],
      additionalRequirements: [],
    };

    try {
      const data = sherpaResponse.data;

      // Find the visa requirements information group
      const visaInfoGroup = data.attributes.informationGroups.find(
        (group) => group.name === 'Visa Requirements',
      );

      if (visaInfoGroup) {
        // Get the destination grouping (e.g., "France")
        const destGrouping = visaInfoGroup.groupings.find(
          (g) => g.name === data.attributes.travelNodes[1].locationName,
        );

        if (destGrouping) {
          // Check if visa is required
          if (destGrouping.enforcement === 'NOT_REQUIRED') {
            result.eligible = true;
            result.visaType = 'VISA_FREE';
          } else {
            // If visa is required, get the procedure IDs
            const visaProcIds = destGrouping.data.map((d) => d.id);

            // Find visa procedures in the included data
            const visaProcs = sherpaResponse.included.filter(
              (inc) => visaProcIds.includes(inc.id) && inc.type === 'PROCEDURE',
            );

            if (visaProcs.length > 0) {
              result.eligible = true;

              // Check if e-visa is available
              const eVisaProcs = visaProcs.filter(
                (p) =>
                  p.attributes.documentTypes &&
                  p.attributes.documentTypes.includes('E_VISA'),
              );

              result.eVisaAvailable = eVisaProcs.length > 0;
              result.visaType = result.eVisaAvailable
                ? 'E_VISA'
                : 'STANDARD_VISA';

              // Extract visa requirements
              result.requirements = visaProcs.map((p) => ({
                title: p.attributes.title,
                description: p.attributes.description,
                documentType: p.attributes.documentTypes || [],
                more: p.attributes.more || [],
                enforcement: p.attributes.enforcement,
                category: p.attributes.category,
                subCategory: p.attributes.subCategory,
                sources: p.attributes.sources || [],
                lastUpdatedAt: p.attributes.lastUpdatedAt,
              }));
            }
          }
        }
      }

      // Get additional requirements (passport, documents, etc.)
      const additionalInfoGroups = data.attributes.informationGroups.filter(
        (group) =>
          group.name !== 'Visa Requirements' &&
          (group.name === 'Passport and Documents' ||
            group.type === 'DOCUMENTS_AND_FORMS'),
      );

      if (additionalInfoGroups.length > 0) {
        // Process each additional information group
        for (const infoGroup of additionalInfoGroups) {
          const destGroupings = infoGroup.groupings || [];

          for (const grouping of destGroupings) {
            if (grouping.data && grouping.data.length > 0) {
              const procIds = grouping.data.map((d) => d.id);

              // Find procedures in the included data
              const additionalProcs = sherpaResponse.included.filter(
                (inc) => procIds.includes(inc.id) && inc.type === 'PROCEDURE',
              );

              if (additionalProcs.length > 0) {
                // Extract additional requirements
                const requirements = additionalProcs.map((p) => ({
                  title: p.attributes.title,
                  description: p.attributes.description,
                  documentType: p.attributes.documentTypes || [],
                  more: p.attributes.more || [],
                  enforcement: p.attributes.enforcement,
                  category: p.attributes.category,
                  subCategory: p.attributes.subCategory,
                  sources: p.attributes.sources || [],
                  lastUpdatedAt: p.attributes.lastUpdatedAt,
                }));

                result.additionalRequirements = [
                  ...result.additionalRequirements,
                  ...requirements,
                ];
              }
            }
          }
        }
      }

      // If we haven't found visa requirements, check if there's an overall headline that gives a clue
      if (!result.eligible && data.attributes.headline) {
        const headline = data.attributes.headline.toLowerCase();
        if (headline.includes('can enter') || headline.includes('can travel')) {
          result.eligible = true;

          // Try to determine visa type from headline
          if (
            headline.includes('visa free') ||
            headline.includes('without a visa')
          ) {
            result.visaType = 'VISA_FREE';
          } else if (headline.includes('e-visa')) {
            result.visaType = 'E_VISA';
            result.eVisaAvailable = true;
          } else {
            result.visaType = 'STANDARD_VISA';
          }
        }
      }

      // Format for a consistent response
      return {
        eligible: result.eligible,
        visaType: result.visaType,
        eVisaAvailable: result.eVisaAvailable,
        requirements: result.requirements,
        additionalRequirements: result.additionalRequirements,
        travelInfo: {
          originCountry: data.attributes.travelNodes[0].locationName,
          destinationCountry: data.attributes.travelNodes[1].locationName,
          headline: data.attributes.headline || '',
        },
      };
    } catch (error) {
      this.logger.error(
        'Error extracting visa requirements from Sherpa response',
        error,
      );
      this.logger.debug(
        'Sherpa response structure:',
        JSON.stringify(sherpaResponse, null, 2),
      );
      // Return a minimal result if parsing fails
      return result;
    }
  }
}
