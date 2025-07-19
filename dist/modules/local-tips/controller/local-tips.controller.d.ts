import { BaseResponse } from 'src/libs/core/base/base.response';
import { LocalTipsService } from '../service/local-tips.service';
export declare class LocalTipsController {
    private readonly localTipsService;
    private readonly logger;
    constructor(localTipsService: LocalTipsService);
    getSafety(countryCode: string): Promise<BaseResponse<Record<string, string>>>;
    getCustoms(countryCode: string): Promise<BaseResponse<Record<string, string>>>;
    getComms(countryCode: string): Promise<BaseResponse<Record<string, string>>>;
    getFood(countryCode: string): Promise<BaseResponse<Record<string, string>>>;
    getTransport(countryCode: string): Promise<BaseResponse<Record<string, string>>>;
    getFullOverview(countryCode: string, forceRefresh: string): Promise<BaseResponse<import("../entity/local-tips.entity").LocalTips>>;
    getStructuredOverview(countryCode: string): Promise<BaseResponse<{
        countryCode: string;
        countryName: string;
        flag: string;
        safety: Record<string, string>;
        foodNotes: Record<string, string>;
        transport: Record<string, string>;
        communication: Record<string, string>;
        customs: Record<string, string>;
    }>>;
}
