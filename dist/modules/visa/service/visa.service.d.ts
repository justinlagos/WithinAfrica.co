import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { Visa } from '../entity/visa.entity';
import { RapidApiService } from './Ivisa.service';
import { SherpaApiService } from './sherpa.service';
export declare class VisaService implements BaseService<Visa> {
    private readonly sherpaApiService;
    private readonly rapidApiService;
    private logger;
    constructor(sherpaApiService: SherpaApiService, rapidApiService: RapidApiService);
    private readonly visaRepository;
    create(entity: Visa): Promise<Visa>;
    findAll(): Promise<Visa[]>;
    update(id: string, entity: Partial<Visa>): Promise<Visa>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<Visa | null>;
    submitApplication(dto: VisaApplicationDto): Promise<Visa>;
    updateApplication(dto: VisaApplicationDto, applicationId: string): Promise<Visa>;
    getAllApplications(query: PaginatedQuery, user: User): Promise<{
        data: Visa[];
        pagination: any;
    }>;
    getApplication(applicationId: string, user: User): Promise<Visa>;
    checkApplicationStatus(applicationId: string, application: Visa): Promise<any>;
    cancelApplication(applicationId: string): Promise<Visa>;
    checkEligibility(nationality: string, destination: string, purpose: string, origin?: string, currency?: string, locale?: string): Promise<any>;
    getVisaFees(nationality: string, destination: string, visaType: string): Promise<any>;
    getProcessingTime(destination: string, visaType: string): Promise<any>;
    trackByTrackingNumber(trackingNumber: string): Promise<Visa>;
}
