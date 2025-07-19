import { AxiosInstance } from 'axios';
export declare class SherpaApiService {
    private readonly axiosClient;
    private logger;
    constructor(axiosClient: AxiosInstance);
    checkEligibility(nationality: string, destination: string, purpose: string, origin?: string, type?: string, currency?: string, locale?: string): Promise<any>;
    getVisaRequirements(nationality: string, destination: string, purpose?: string): Promise<any>;
    getVisaFees(nationality: string, destination: string, visaType: string): Promise<any>;
    private extractFeeInformation;
    getProcessingTime(destination: string, visaType: string): Promise<any>;
    private extractProcessingTimeInfo;
    private extractVisaRequirements;
}
