import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Response } from 'express';
import PDFDocument from 'pdfkit';
import { ToolkitCategory } from 'src/libs/common';
import { TravelStyle } from 'src/libs/common/constants';
import {
  getRegionFromCountryCode,
  handleErrorCatch,
} from 'src/libs/common/helpers/util';
import { CreateToolkitEntryDto } from '../dto/create-toolkit-entry.dto';
import { UpdateToolkitEntryDto } from '../dto/update-toolkit-entry.dto';
import { ToolkitRepository } from '../repository/toolkit.repository';

@Injectable()
export class ToolkitService {
  private readonly logger = new Logger(ToolkitService.name);

  constructor(
    private readonly toolkitRepo: ToolkitRepository,
    private readonly configService: ConfigService,
  ) {}

  async create(dto: CreateToolkitEntryDto) {
    try {
      const entry = this.toolkitRepo.create(dto);
      return await this.toolkitRepo.save(entry);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findAllGrouped() {
    try {
      const entries = await this.toolkitRepo.findPaginated({
        page: 1,
        size: 1000,
      });
      const grouped = {} as Record<string, any[]>;
      for (const entry of entries.data) {
        if (!grouped[entry.category]) grouped[entry.category] = [];
        grouped[entry.category].push(entry);
      }
      return grouped;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findByCategory(category: ToolkitCategory) {
    try {
      return await this.toolkitRepo.findByCategory(category);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findOne(id: string) {
    try {
      return await this.toolkitRepo.findById(id);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async update(id: string, dto: UpdateToolkitEntryDto) {
    try {
      await this.findOne(id); // Validate existence
      await this.toolkitRepo.findOneAndUpdateById(id, dto);
      return await this.findOne(id);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async remove(id: string) {
    try {
      return await this.toolkitRepo.deleteById(id);
    } catch (error) {
      handleErrorCatch(error);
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

  async generatePackingListPDF(items: string[], res: Response) {
    try {
      const doc = new PDFDocument();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="packing-list.pdf"',
      );
      doc.pipe(res);

      doc.fontSize(18).text('Packing List', { underline: true });
      doc.moveDown();

      items.forEach((item, index) => {
        doc.fontSize(12).text(`${index + 1}. ${item}`);
      });

      doc.end();
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
