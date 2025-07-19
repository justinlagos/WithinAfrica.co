import { TravelStyle } from 'src/libs/common';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { ExtraToolkitService } from '../service/extra-toolkit.service';
export declare class ExtraToolkitController {
    private readonly extraToolkitService;
    constructor(extraToolkitService: ExtraToolkitService);
    getBudgetEstimate(country: string, days: string, people: string, style: TravelStyle): Promise<BaseResponse<{
        region: string;
        country: string;
        days: number;
        people: number;
        travelStyle: TravelStyle;
        dailyCost: any;
        estimatedTotal: number;
    }>>;
    getWeather(city1?: string, city2?: string, country?: string): Promise<BaseResponse<{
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
    }[]>>;
    getTimezone(city: string, country?: string): Promise<BaseResponse<{
        city: any;
        country: any;
        timezone: any;
        localtime: any;
        offset: any;
    }>>;
    convertCurrency(from: string, to: string, amount: string): Promise<BaseResponse<{
        from: string;
        to: string;
        originalAmount: number;
        convertedAmount: any;
        rate: any;
        date: any;
        provider: string;
    }>>;
    getConvertedBudgetPerDay(passportCountryCode: string, destinationCountryCode: string, people?: string): Promise<BaseResponse<{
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
    }>>;
    getTravelMeta(country: string): Promise<BaseResponse<{
        destination: any;
        passport: {
            code: string;
            name: string;
        };
    }>>;
    getEmbassyInfo(passport: string, destination: string): Promise<BaseResponse<import("../entity/embassy-info.entity").EmbassyInfo | {
        passportCountry: string;
        destinationCountry: string;
        embassy: string;
        error: string;
    }>>;
    getPlannerSummary(country: string, passport?: string): Promise<BaseResponse<{
        errors: {
            [k: string]: any;
        };
        budgetEstimate: {
            region: string;
            country: string;
            days: number;
            people: number;
            travelStyle: TravelStyle;
            dailyCost: any;
            estimatedTotal: number;
        };
        weather: {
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
        }[];
        timezone: {
            city: any;
            country: any;
            timezone: any;
            localtime: any;
            offset: any;
        };
        convertedCurrency: {
            from: string;
            to: string;
            originalAmount: number;
            convertedAmount: any;
            rate: any;
            date: any;
            provider: string;
        };
        convertedBudgetPerDay: {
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
        };
        embassyInfo: import("../entity/embassy-info.entity").EmbassyInfo | {
            passportCountry: string;
            destinationCountry: string;
            embassy: string;
            error: string;
        };
    }>>;
}
