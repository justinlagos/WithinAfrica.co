import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';

@Injectable()
export class OpenTripMapService implements BaseService<any> {
  private readonly logger = new Logger(OpenTripMapService.name);

  constructor(
    @Inject('PRIMARY_CLIENT') private readonly primaryClient: AxiosInstance,
    @Inject('FALLBACK_CLIENT') private readonly fallbackClient: AxiosInstance,
  ) {}

  async getCityCoordinates(name: string, country?: string): Promise<any> {
    this.logger.log(`[getCityCoordinates] -> name="${name}", country="${country || 'N/A'}"`);
    try {
      const response = await this.primaryClient.get('/places/geoname', {
        params: { name, country, apikey: process.env.OPENTRIPMAP_API_KEY },
      });
      this.logger.log(`[getCityCoordinates] -> success`);
      return response.data;
    } catch (error) {
      this.logger.error(`[getCityCoordinates] -> error: ${error.message}`);
      handleErrorCatch(error);
    }
  }

  async getNearbyPOIs(
    lat: number,
    lon: number,
    radius = 2000,
    kinds = 'interesting_places',
    limit = 50,
  ): Promise<any> {
    this.logger.log(`[getNearbyPOIs] -> lat=${lat}, lon=${lon}, radius=${radius}, kinds=${kinds}`);
    try {
      const response = await this.primaryClient.get('/places/radius', {
        params: {
          lat,
          lon,
          radius,
          kinds,
          limit,
          apikey: process.env.OPENTRIPMAP_API_KEY,
        },
      });
      this.logger.log(`[getNearbyPOIs] -> success, returned ${response.data?.length ?? 0} items`);
      return response.data;
    } catch (error) {
      this.logger.error(`[getNearbyPOIs] -> failed: ${error.message}`);
      handleErrorCatch(error);
    }
  }

  async getPlaceDetails(xid: string): Promise<any> {
    this.logger.log(`[getPlaceDetails] -> xid=${xid}`);
    try {
      const response = await this.primaryClient.get(`/places/xid/${xid}`, {
        params: { apikey: process.env.OPENTRIPMAP_API_KEY },
      });
      this.logger.log(`[getPlaceDetails] -> success for xid=${xid}`);
      return response.data;
    } catch (error) {
      this.logger.error(`[getPlaceDetails] -> error for xid=${xid}: ${error.message}`);
      handleErrorCatch(error);
    }
  }

  // Stub methods required by BaseService interface
  async create(): Promise<any> {
    throw new Error('Method not implemented.');
  }

  async findAll(): Promise<any[]> {
    throw new Error('Method not implemented.');
  }

  async update(): Promise<any> {
    throw new Error('Method not implemented.');
  }

  async delete(): Promise<void> {
    throw new Error('Method not implemented.');
  }

  async findById(): Promise<any> {
    throw new Error('Method not implemented.');
  }
}
