import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { VisaService } from '../service/visa.service';
import { CheckEligibilityDto } from '../dto/check-eligibilty.dto';
export declare class VisaController {
    private readonly service;
    constructor(service: VisaService);
    apply(dto: VisaApplicationDto): Promise<BaseResponse<import("../entity/visa.entity").Visa>>;
    update(dto: VisaApplicationDto, applicationId: string): Promise<BaseResponse<import("../entity/visa.entity").Visa>>;
    getAllApplications(query: PaginatedQuery, user: User): Promise<PaginatedResponse<any[]>>;
    getApplication(applicationId: string, user: User): Promise<BaseResponse<import("../entity/visa.entity").Visa>>;
    checkStatus(applicationId: string, user: User): Promise<BaseResponse<any>>;
    cancel(applicationId: string, user: User): Promise<BaseResponse<number> | BaseResponse<import("../entity/visa.entity").Visa>>;
    checkEligibility(checkEligibilityDto: CheckEligibilityDto): Promise<BaseResponse<any>>;
    getFees(nationality: string, destination: string, visaType: string): Promise<BaseResponse<any>>;
    getProcessingTime(destination: string, visaType: string): Promise<BaseResponse<any>>;
    trackByTrackingNumber(trackingNumber: string): Promise<BaseResponse<import("../entity/visa.entity").Visa>>;
}
