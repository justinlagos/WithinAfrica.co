import { ConfigService } from '@nestjs/config';
import { TravelStyle } from 'src/libs/common';
import { EntityManager } from 'typeorm';
import { EmbassyInfo } from '../entity/embassy-info.entity';
export declare class ExtraToolkitService {
    private readonly configService;
    private readonly entityManager;
    private readonly logger;
    private getCountryNameFromCode;
    constructor(configService: ConfigService, entityManager: EntityManager);
    getTimezone(city: string, country?: string): Promise<{
        city: any;
        country: any;
        timezone: any;
        localtime: any;
        offset: any;
    }>;
    convertCurrency(from: string, to: string, amount: number): Promise<{
        from: string;
        to: string;
        originalAmount: number;
        convertedAmount: any;
        rate: any;
        date: any;
        provider: string;
    }>;
    getBudgetEstimate(params: {
        country: string;
        days: number;
        people: number;
        style: TravelStyle;
    }): Promise<{
        region: string;
        country: string;
        days: number;
        people: number;
        travelStyle: TravelStyle;
        dailyCost: any;
        estimatedTotal: number;
    }>;
    getWeatherForCities(city1?: string, city2?: string, country?: string): Promise<{
        city: any;
        country: any;
        temperature: any;
        condition: any;
        icon: any;
        localtime: any;
        windKph: any;
        windDir: any;
        humidity: any;
        visibilityKm: any;
    }[]>;
    getConvertedBudgetPerDay(params: {
        passportCountryCode: string;
        destinationCountryCode: string;
        people?: number;
    }): Promise<{
        input: {
            passportInput: string;
            destinationInput: string;
        };
        passportCountry: string;
        destinationCountry: any;
        currency: string;
        people: number;
        pricingPerDay: any[];
        provider: string;
    }>;
    getTravelMeta(destinationInput: string, passportInput?: string): Promise<{
        destination: any;
        passport: {
            code: string;
            name: string;
        };
    }>;
    getEmbassyDetails(passport: string, destination: string): Promise<EmbassyInfo | {
        passportCountry: string;
        destinationCountry: string;
        embassy: string;
        error: string;
    }>;
}
