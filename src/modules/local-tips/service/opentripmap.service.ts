// src/modules/local-tips/service/opentripmap.service.ts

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
    try {
      const response = await this.primaryClient.get('/places/geoname', {
        params: { name, country, apikey: process.env.OPENTRIPMAP_API_KEY },
      });
      return response.data;
    } catch (error) {
      this.logger.error('Primary OpenTripMap API failed for geoname', error);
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
      return response.data;
    } catch (error) {
      this.logger.error('Primary OpenTripMap API failed for POIs', error);
      handleErrorCatch(error);
    }
  }

  async getPlaceDetails(xid: string): Promise<any> {
    try {
      const response = await this.primaryClient.get(`/places/xid/${xid}`, {
        params: { apikey: process.env.OPENTRIPMAP_API_KEY },
      });
      return response.data;
    } catch (error) {
      this.logger.error('Primary OpenTripMap API failed for POI details', error);
      handleErrorCatch(error);
    }
  }

  // BaseService placeholder methods (not used but required)
  async create(entity: any): Promise<any> {
    throw new Error('Method not implemented.');
  }

  async findAll(): Promise<any[]> {
    throw new Error('Method not implemented.');
  }

  async update(id: string, entity: Partial<any>): Promise<any> {
    throw new Error('Method not implemented.');
  }

  async delete(id: string): Promise<void> {
    throw new Error('Method not implemented.');
  }

  async findById(id: string): Promise<any> {
    throw new Error('Method not implemented.');
  }
}
