import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  getRegionFromCountryCode,
  handleErrorCatch,
} from 'src/libs/common/helpers/util';
import axios from 'axios';
import { TravelStyle } from 'src/libs/common';

@Injectable()
export class ExtraToolkitService {
  private readonly logger = new Logger(ExtraToolkitService.name);

  constructor(private readonly configService: ConfigService) {}

  async getTimezone(city: string) {
    try {
      const apiKey = this.configService.get<string>('TIMEZONE_API_KEY');
      const url = `http://api.timezonedb.com/v2.1/get-time-zone?key=${apiKey}&format=json&by=zone&zone=${city}`;
      const { data } = await axios.get(url);

      return {
        zoneName: data.zoneName,
        abbreviation: data.abbreviation,
        gmtOffset: data.gmtOffset,
        formatted: data.formatted,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async convertCurrency(from: string, to: string, amount: number) {
    try {
      const safeFrom = from.trim().toUpperCase();
      const safeTo = to.trim().toUpperCase();
      const safeAmount = Number(amount);

      if (!safeFrom || !safeTo || isNaN(safeAmount) || safeAmount <= 0) {
        throw new Error('Invalid currency conversion input');
      }

      this.logger.log(`Converting ${safeAmount} from ${safeFrom} to ${safeTo}`);

      const frankfurterUrl = `https://api.frankfurter.app/latest?amount=${safeAmount}&from=${safeFrom}&to=${safeTo}`;
      const frankfurterRes = await axios.get(frankfurterUrl);

      if (frankfurterRes.data?.rates?.[safeTo]) {
        return {
          from: safeFrom,
          to: safeTo,
          originalAmount: safeAmount,
          convertedAmount: frankfurterRes.data.rates[safeTo],
          rate: frankfurterRes.data.rates[safeTo] / safeAmount,
          date: frankfurterRes.data.date,
          provider: 'Frankfurter',
        };
      }

      throw new Error('Frankfurter returned no rate');
    } catch (primaryError) {
      this.logger.warn(
        `Frankfurter failed: ${primaryError.message}. Falling back to ExchangeRate.host.`,
      );

      try {
        const apiKey = this.configService.get<string>('EXCHANGEHOST_API_KEY');
        const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}&apikey=${apiKey}`;
        const { data } = await axios.get(url);

        if (data?.result) {
          return {
            from,
            to,
            originalAmount: amount,
            convertedAmount: data.result,
            rate: data.info?.rate,
            date: data.date,
            provider: 'ExchangeRate.host',
          };
        }

        throw new Error('ExchangeRate.host returned no result');
      } catch (fallbackError) {
        this.logger.error('Both currency providers failed.', fallbackError);
        handleErrorCatch(fallbackError);
      }
    }
  }

  async getBudgetEstimate(params: {
    country: string;
    days: number;
    people: number;
    style: TravelStyle;
  }) {
    try {
      const region = getRegionFromCountryCode(params.country);
      const costMatrix = {
        Africa: { budget: 30, mid: 60, luxury: 120 },
        Europe: { budget: 50, mid: 100, luxury: 200 },
        Asia: { budget: 40, mid: 80, luxury: 160 },
        'North America': { budget: 70, mid: 130, luxury: 300 },
        'South America': { budget: 35, mid: 75, luxury: 140 },
        Oceania: { budget: 60, mid: 110, luxury: 220 },
      };

      const dailyCost = costMatrix[region]?.[params.style];
      if (!dailyCost) {
        throw new Error(
          `Unsupported region or style: ${region} / ${params.style}`,
        );
      }

      return {
        region,
        country: params.country,
        days: params.days,
        people: params.people,
        travelStyle: params.style,
        dailyCost,
        estimatedTotal: dailyCost * params.days * params.people,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getWeather(city: string) {
    try {
      const apiKey = this.configService.get<string>('WEATHER_API_KEY');
      const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
      const { data } = await axios.get(url);

      return {
        city: data.location.name,
        country: data.location.country,
        temperature: data.current.temp_c,
        condition: data.current.condition.text,
        icon: data.current.condition.icon,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
