import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { TravelStyle } from 'src/libs/common';
import { africanCountries } from 'src/libs/common/countries/african-countries';
import {
  countryMetaMap,
  countryToCurrencyMap,
  getRegionFromCountryCode,
  resolveCountryCode,
  travelMetaMap,
  handleErrorCatch,
} from 'src/libs/common/helpers/util';
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EmbassyInfo } from '../entity/embassy-info.entity';
import { countries } from 'src/libs/common/countries/countries';
@Injectable()
export class ExtraToolkitService {
  private readonly logger = new Logger(ExtraToolkitService.name);
  private getCountryNameFromCode(alpha2Code: string): string {
    const match = countries.find(
      (c) => c.alpha2.toUpperCase() === alpha2Code.toUpperCase(),
    );
    return match?.name || alpha2Code;
  }

  constructor(
    private readonly configService: ConfigService,
    @InjectEntityManager() private readonly entityManager: EntityManager,
  ) {}

  async getTimezone(city: string, country?: string) {
    try {
      const apiKey = this.configService.get<string>('TIMEZONE_API_KEY');
      const location = country ? `${city},${country}` : city;
      const url = `http://api.weatherapi.com/v1/timezone.json?key=${apiKey}&q=${location}`;
      const { data } = await axios.get(url);
      return {
        city: data.location.name,
        country: data.location.country,
        timezone: data.location.tz_id,
        localtime: data.location.localtime,
        offset: data.location.utc_offset,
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

      const resolvedFrom = countryToCurrencyMap[safeFrom] || safeFrom;
      const resolvedTo = countryToCurrencyMap[safeTo] || safeTo;

      const apiKey = this.configService.get<string>('EXCHANGEHOST_API_KEY');

      const url = `https://api.apilayer.com/exchangerates_data/convert?from=${resolvedFrom}&to=${resolvedTo}&amount=${safeAmount}`;

      this.logger.log(
        `Converting ${safeAmount} from ${resolvedFrom} to ${resolvedTo} via Premium ExchangeRate API`,
      );

      const { data } = await axios.get(url, {
        headers: {
          apikey: apiKey,
        },
      });

      if (!data?.result) {
        throw new Error('Exchange rate API returned no result');
      }

      return {
        from: resolvedFrom,
        to: resolvedTo,
        originalAmount: safeAmount,
        convertedAmount: data.result,
        rate: data.info?.rate,
        date: data.date,
        provider: 'ExchangeRate.host (premium)',
      };
    } catch (error) {
      this.logger.error('Currency conversion failed', error);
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
      console.log('Calculating budget estimate with params:', params);
      const region = getRegionFromCountryCode(params.country);
      if (!region || region === 'Unknown') {
        throw new BadRequestException(
          `Unsupported country code: ${params.country}`,
        );
      }
      console.log('Resolved region:', region);

      if (params.days <= 0 || params.people <= 0) {
        throw new BadRequestException(
          'Days and people must be greater than zero',
        );
      }

      if (!Object.values(TravelStyle).includes(params.style)) {
        throw new BadRequestException(
          `Unsupported travel style: ${params.style}`,
        );
      }
      const costMatrix = {
        Africa: { budget: 30, mid: 60, luxury: 120 },
        Europe: { budget: 50, mid: 100, luxury: 200 },
        Asia: { budget: 40, mid: 80, luxury: 160 },
        'North America': { budget: 70, mid: 130, luxury: 300 },
        'South America': { budget: 35, mid: 75, luxury: 140 },
        Oceania: { budget: 60, mid: 110, luxury: 220 },
      };
      console.log('Cost matrix:', costMatrix);
      console.log('Selected region:', region);
      console.log('Selected style:', params.style);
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

  async getWeatherForCities(city1?: string, city2?: string, country?: string) {
    try {
      const cities = [city1, city2].filter(Boolean); // remove undefined/null

      if (cities.length === 0) {
        throw new BadRequestException('At least one city must be provided');
      }

      const apiKey = this.configService.get<string>('WEATHER_API_KEY');

      const queries = cities.map((city) =>
        country ? `${city},${country}` : city,
      );

      const results = await Promise.all(
        queries.map(async (query) => {
          const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}`;
          const { data } = await axios.get(url);
          return {
            city: data.location.name,
            country: data.location.country,
            temperature: data.current.temp_c,
            condition: data.current.condition.text,
            icon: data.current.condition.icon,
            localtime: data.location.localtime,
            windKph: data.current.wind_kph,
            windDir: data.current.wind_dir,
            humidity: data.current.humidity,
            visibilityKm: data.current.vis_km,
          };
        }),
      );

      return results;
    } catch (error) {
      this.logger.error('Weather fetch failed', error);
      handleErrorCatch(error);
    }
  }

  async getConvertedBudgetPerDay(params: {
    passportCountryCode: string;
    destinationCountryCode: string;
    people?: number;
  }) {
    try {
      const {
        passportCountryCode,
        destinationCountryCode,
        people = 0,
      } = params;

      const passportCode = resolveCountryCode(passportCountryCode);
      const destinationCode = resolveCountryCode(destinationCountryCode);

      if (!passportCode || !destinationCode) {
        throw new Error(
          `Invalid country input: ${passportCountryCode} / ${destinationCountryCode}`,
        );
      }

      const destinationMeta = countryMetaMap[destinationCode.toUpperCase()];
      if (!destinationMeta) {
        throw new Error(`Unsupported destination country: ${destinationCode}`);
      }

      const destinationCurrency = countryToCurrencyMap[destinationCode];
      const passportCurrency = countryToCurrencyMap[passportCode];

      if (!destinationCurrency || !passportCurrency) {
        throw new Error(`Missing currency mapping for one of the countries`);
      }

      const styleKeys: TravelStyle[] = [
        TravelStyle.BUDGET,
        TravelStyle.MID,
        TravelStyle.LUXURY,
      ];

      const results = [];

      for (const style of styleKeys) {
        const key = style.toLowerCase() as keyof typeof destinationMeta.costs;
        const originalDaily = destinationMeta.costs[key];
        const conversion = await this.convertCurrency(
          destinationCurrency,
          passportCurrency,
          originalDaily,
        );

        results.push({
          travelStyle: style,
          originalDailyCost: `${originalDaily} ${destinationCurrency}`,
          convertedDailyCost: `${conversion.convertedAmount.toFixed(2)} ${passportCurrency}`,
          totalForPeople:
            people > 0
              ? `${(conversion.convertedAmount * people).toFixed(2)} ${passportCurrency}`
              : null,
          rate: conversion.rate,
        });
      }
      return {
        input: {
          passportInput: passportCountryCode,
          destinationInput: destinationCountryCode,
        },
        passportCountry: passportCode,
        destinationCountry: destinationMeta.name,
        currency: passportCurrency,
        people,
        pricingPerDay: results,
        provider: 'ExchangeRate.host (premium)',
      };
    } catch (error) {
      this.logger.error('Budget per day conversion failed', error);
      handleErrorCatch(error);
    }
  }
  // TODO REMOVE THE TRAVELMETADATA RETURNING EMBASSY AND USE GPT AS THE PROMPT
  async getTravelMeta(destinationInput: string, passportInput?: string) {
    try {
      const resolveCountry = (input: string) => {
        const code = input.trim().toUpperCase();
        const name = input.trim().toLowerCase();
        return africanCountries.find(
          (c) =>
            c.code === code ||
            c.alpha2 === code ||
            c.alpha3 === code ||
            c.name.toLowerCase() === name,
        );
      };

      const destination = resolveCountry(destinationInput);
      // if (!destination) throw new Error(`No travel meta found for '${destinationInput}'`);

      const passport = passportInput ? resolveCountry(passportInput) : null;

      const enrich = (country: any) => ({
        ...country,
        capital: country.capital,
        currencyCode: country.currency,
        currencySymbol: country.currencySymbol || country.currency,
        topCities: [country.capital],
        travelMeta: travelMetaMap[country.alpha2] || {
          name: country.name,
          bestTime: 'Year-round',
          climate: 'Varies by region',
          drySeason: 'N/A',
          rainySeason: 'N/A',
          costOfLiving: {
            level: 'Moderate',
            hotel: null,
            meal: null,
            transport: null,
            activities: null,
          },
        },
      });

      return {
        destination: enrich(destination),
        passport: passport
          ? { code: passport.code, name: passport.name }
          : null,
      };
    } catch (error) {
      this.logger.error('Travel meta lookup failed', error);
      handleErrorCatch(error);
    }
  }
  async getEmbassyDetails(passport: string, destination: string) {
    const passportCode = resolveCountryCode(passport);
    const destinationCode = resolveCountryCode(destination);

    const passportName = this.getCountryNameFromCode(passportCode);
    const destinationName = this.getCountryNameFromCode(destinationCode);

    this.logger.debug(
      `Input => passport: ${passport}, destination: ${destination}`,
    );
    this.logger.debug(
      `Resolved => passportCode: ${passportCode}, destinationCode: ${destinationCode}`,
    );

    try {
      if (!passportCode || !destinationCode) {
        throw new BadRequestException(
          'Invalid passport or destination country',
        );
      }

      // Step 1: Check DB cache
      const existing = await this.entityManager.findOne(EmbassyInfo, {
        where: {
          passportCountry: passportCode,
          destinationCountry: destinationCode,
        },
      });
      if (existing) return existing;

      // Step 2: Ask GPT if embassy exists
      const existencePrompt = `
  Answer strictly in JSON. Is there an official embassy of ${destinationName} (${destinationCode}) located in ${passportName} (${passportCode})?
  Return ONLY:
  { "answer": "yes" }
  or
  { "answer": "no" }
  If unsure or no data, return { "answer": "no" }. No commentary.
  `;

      const existenceResponse = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4-turbo',
          messages: [{ role: 'user', content: existencePrompt }],
          temperature: 0.0,
        },
        {
          headers: {
            Authorization: `Bearer ${this.configService.get<string>('OPENAI_API_KEY')}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const existenceRaw =
        existenceResponse.data.choices?.[0]?.message?.content || '{}';
      const existenceParsed = JSON.parse(
        existenceRaw.replace(/```json|```/gi, '').trim(),
      );

      this.logger.debug(
        `GPT embassy existence check response: ${JSON.stringify(existenceParsed)}`,
      );
      this.logger.debug(`Embassy existence answer: ${existenceParsed.answer}`);

      if (!['yes', 'no'].includes(existenceParsed.answer?.toLowerCase?.())) {
        this.logger.warn(
          `Unexpected GPT answer: ${JSON.stringify(existenceParsed)} — aborting`,
        );
        throw new Error('GPT did not return a valid embassy existence answer.');
      }

      if (existenceParsed.answer?.toLowerCase() === 'no') {
        this.logger.warn(
          `[GPT Warning] Embassy marked as "no" for ${destinationName} in ${passportName}. Caching placeholder.`,
        );

        const placeholder = this.entityManager.create(EmbassyInfo, {
          passportCountry: passportCode,
          destinationCountry: destinationCode,
          embassy: 'Not available',
          location: 'Not available',
          phone: {
            main: 'Not available',
            emergency: null,
          },
          email: 'Not available',
          businessHours: 'Not available',
        });

        return await this.entityManager.save(placeholder);
      }

      // Step 3: Ask GPT for embassy details
      this.logger.log(
        `[Embassy Check] → Embassy exists. Fetching detailed info for ${destinationName} in ${passportName}...`,
      );

      const detailsPrompt = `
  You are an embassy assistant. Provide information about the embassy of ${destinationName} located in ${passportName}.
  
  Return ONLY a valid JSON object:
  {
    "embassy": "Embassy of ${destinationName} in ${passportName}",
    "location": "official physical address",
    "phone": {
      "main": "official main line",
      "emergency": "emergency contact or null"
    },
    "email": "official email address",
    "businessHours": "e.g. Monday to Friday, 9:00 AM – 5:00 PM"
  }
  No commentary, no placeholders, no assumptions.
  `;

      const detailsResponse = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4-turbo',
          messages: [{ role: 'user', content: detailsPrompt }],
          temperature: 0.1,
        },
        {
          headers: {
            Authorization: `Bearer ${this.configService.get<string>('OPENAI_API_KEY')}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const content = detailsResponse.data.choices?.[0]?.message?.content;
      this.logger.debug(`GPT detailed embassy response: ${content}`);

      const cleanJson = content.replace(/```json|```/gi, '').trim();
      const parsed = JSON.parse(cleanJson);

      const newEntry = this.entityManager.create(EmbassyInfo, {
        passportCountry: passportCode,
        destinationCountry: destinationCode,
        embassy: parsed.embassy,
        location: parsed.location,
        phone: parsed.phone,
        email: parsed.email,
        businessHours: parsed.businessHours,
      });

      return await this.entityManager.save(newEntry);
    } catch (error) {
      this.logger.error(
        'Embassy info fetch/save failed',
        error?.message || error,
      );

      return {
        passportCountry: passportCode,
        destinationCountry: destinationCode,
        embassy: 'Not available',
        error: 'Embassy details unavailable',
      };
    }
  }
}
