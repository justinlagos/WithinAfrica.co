import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PricelineHotelSearchDto } from '../dto/priceline-hotel-search.dto';
import { PricelineHotelContractDto } from '../dto/priceline-hotel-contract.dto';
import { PricelineHotelBookingDto } from '../dto/priceline-hotel-booking.dto';

@Injectable()
export class PricelineHotelsService {
  private readonly logger = new Logger(PricelineHotelsService.name);
  private readonly BASE_URL = 'https://api-sandbox.rezserver.com/api/car';
  private readonly REFID = process.env.PRICELINE_REFID;
  private readonly API_KEY = process.env.PRICELINE_API_KEY;

  private async sendGetRequest(endpoint: string, params: Record<string, any>) {
    try {
      const response = await axios.get(`${this.BASE_URL}/${endpoint}`, {
        params: {
          refid: this.REFID,
          api_key: this.API_KEY,
          format: 'json2',
          ...params,
        },
      });
      return response.data;
    } catch (error) {
      this.logger.error(`GET ${endpoint} failed`, error);
      throw error;
    }
  }

  private async sendPostRequest(endpoint: string, data: Record<string, any>) {
    try {
      const response = await axios.post(
        `${this.BASE_URL}/${endpoint}`,
        new URLSearchParams({
          refid: this.REFID,
          api_key: this.API_KEY,
          format: 'json2',
          ...data,
        }),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`POST ${endpoint} failed`, error);
      throw error;
    }
  }

  async searchHotels(dto: PricelineHotelSearchDto) {
    const params = {
      pickup_date: dto.pickup_date,
      dropoff_date: dto.dropoff_date,
      pickup_airport_code: dto.pickup_airport_code,
      pickup_time: dto.pickup_time ?? '10:00',
      dropoff_time: dto.dropoff_time ?? '10:00',
      currency: dto.currency ?? 'USD',
      driver_age: dto.driver_age,
      client_ip: dto.client_ip,
      client_user_agent: dto.client_user_agent,
      sid: dto.sid,
      sort: dto.sort,
      campaign_only: dto.campaign_only,
    };

    const data = await this.sendGetRequest('getResultsRequest', params);
    return data?.getCarResultsRequest?.results || [];
  }

  async getContract(dto: PricelineHotelContractDto) {
    const params = {
      ppn_bundle: dto.ppn_bundle,
      currency: dto.currency,
      client_ip: dto.client_ip,
      client_user_agent: dto.client_user_agent,
      sid: dto.sid,
    };

    const data = await this.sendGetRequest('getContractRequest', params);
    return data?.getCarContractRequest?.results || {};
  }

  async bookHotel(dto: PricelineHotelBookingDto) {
    const data = {
      ppn_bundle: dto.ppn_bundle,
      cust_email: dto.cust_email,
      cust_phone: dto.cust_phone,
      driver_first_name: dto.driver_first_name,
      driver_last_name: dto.driver_last_name,
      client_ip: dto.client_ip,
      client_user_agent: dto.client_user_agent,
      sid: dto.sid,
    };

    const response = await this.sendPostRequest('getBookRequest', data);
    return response?.getCarBookRequest?.results || {};
  }
}
