import { AxiosInstance } from 'axios';
export declare class RapidApiService {
    private readonly axiosClient;
    private logger;
    constructor(axiosClient: AxiosInstance);
    checkEligibility(nationality: string, destination: string, purpose: string): Promise<any>;
    getVisaFees(nationality: string, destination: string, visaType: string): Promise<any>;
    getProcessingTime(destination: string, visaType: string): Promise<any>;
    private transformEligibilityResponse;
}
