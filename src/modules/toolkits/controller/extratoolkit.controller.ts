import { Controller, Get, Query, NotFoundException } from '@nestjs/common';
import { TravelStyle } from 'src/libs/common';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { ExtraToolkitService } from '../service/extra-toolkit.service';
import {
  resolveCountryCode,
  countryToCurrencyMap,
} from 'src/libs/common/helpers/util'; // adjust path as needed

@Controller({
  path: 'toolkit',
  version: '1',
})
export class ExtraToolkitController {
  constructor(private readonly extraToolkitService: ExtraToolkitService) {}

  @Get('planner/budget')
  async getBudgetEstimate(
    @Query('country') country: string,
    @Query('days') days: string,
    @Query('people') people: string,
    @Query('style') style: TravelStyle,
  ) {
    const result = await this.extraToolkitService.getBudgetEstimate({
      country,
      days: parseInt(days, 10),
      people: parseInt(people, 10),
      style,
    });
    return BaseResponse.successResponse(result, 'Budget estimate calculated');
  }

  @Get('weather')
  async getWeather(
    @Query('city1') city1?: string,
    @Query('city2') city2?: string,
    @Query('country') country?: string,
  ) {
    const result = await this.extraToolkitService.getWeatherForCities(
      city1,
      city2,
      country,
    );
    return BaseResponse.successResponse(result, 'Weather data fetched');
  }

  @Get('timezone')
  async getTimezone(
    @Query('city') city: string,
    @Query('country') country?: string,
  ) {
    const result = await this.extraToolkitService.getTimezone(city, country);
    return BaseResponse.successResponse(result, 'Timezone data fetched');
  }

  @Get('convert')
  async convertCurrency(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('amount') amount: string,
  ) {
    const result = await this.extraToolkitService.convertCurrency(
      from,
      to,
      parseFloat(amount),
    );
    return BaseResponse.successResponse(result, 'Currency converted');
  }

  @Get('planner/converted-budget')
  async getConvertedBudgetPerDay(
    @Query('passport') passportCountryCode: string,
    @Query('destination') destinationCountryCode: string,
    @Query('people') people?: string,
  ) {
    const result = await this.extraToolkitService.getConvertedBudgetPerDay({
      passportCountryCode,
      destinationCountryCode,
      people: people ? parseInt(people, 10) : 0,
    });
    return BaseResponse.successResponse(result, 'Budget per day calculated');
  }

  @Get('planner/travel-meta')
  async getTravelMeta(@Query('country') country: string) {
    const result = await this.extraToolkitService.getTravelMeta(country);
    return BaseResponse.successResponse(result, 'Travel meta data fetched');
  }

  @Get('planner/summary')
  async getPlannerSummary(
    @Query('country') country: string,
    @Query('passport') passport?: string,
  ) {
    const travelMeta = await this.extraToolkitService.getTravelMeta(country);
    if (!travelMeta) {
      throw new NotFoundException(`No travel meta found for '${country}'`);
    }

    // ✅ Use capital city only
    const city1 = travelMeta.capital;
    const city2 = travelMeta.states?.[1] || null;

    // Execute all services with individual error handling
    const [
      budgetEstimate,
      weather,
      timezone,
      convertedCurrency,
      convertedBudgetPerDay,
    ] = await Promise.allSettled([
      this.extraToolkitService.getBudgetEstimate({
        country: travelMeta.code || country,
        days: 5,
        people: 1,
        style: TravelStyle.MID,
      }),
      this.extraToolkitService.getWeatherForCities(city1, city2, country),
      this.extraToolkitService.getTimezone(city1, country),
      this.extraToolkitService.convertCurrency(
        countryToCurrencyMap[resolveCountryCode(passport || 'USD')] || 'USD',
        travelMeta.currencyCode,
        100,
      ),
      this.extraToolkitService.getConvertedBudgetPerDay({
        passportCountryCode: passport || travelMeta.code || 'USD',
        destinationCountryCode: travelMeta.code || country,
        people: 1,
      }),
    ]);

    // Extract successful results or set to null if failed
    const response = {
      travelMeta,
      budgetEstimate:
        budgetEstimate.status === 'fulfilled' ? budgetEstimate.value : null,
      weather: weather.status === 'fulfilled' ? weather.value : null,
      timezone: timezone.status === 'fulfilled' ? timezone.value : null,
      convertedCurrency:
        convertedCurrency.status === 'fulfilled'
          ? convertedCurrency.value
          : null,
      convertedBudgetPerDay:
        convertedBudgetPerDay.status === 'fulfilled'
          ? convertedBudgetPerDay.value
          : null,
      errors: {
        budgetEstimate:
          budgetEstimate.status === 'rejected'
            ? budgetEstimate.reason?.message || 'Service unavailable'
            : null,
        weather:
          weather.status === 'rejected'
            ? weather.reason?.message || 'Service unavailable'
            : null,
        timezone:
          timezone.status === 'rejected'
            ? timezone.reason?.message || 'Service unavailable'
            : null,
        convertedCurrency:
          convertedCurrency.status === 'rejected'
            ? convertedCurrency.reason?.message || 'Service unavailable'
            : null,
        convertedBudgetPerDay:
          convertedBudgetPerDay.status === 'rejected'
            ? convertedBudgetPerDay.reason?.message || 'Service unavailable'
            : null,
      },
    };

    // Filter out null errors for cleaner response
    const filteredErrors = Object.fromEntries(
      Object.entries(response.errors).filter(([, value]) => value !== null),
    );

    return BaseResponse.successResponse(
      {
        ...response,
        errors:
          Object.keys(filteredErrors).length > 0 ? filteredErrors : undefined,
      },
      'Planner summary fetched successfully',
    );
  }
}
