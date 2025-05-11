import { Inject, Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';
import { VisaStatus } from 'src/libs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { Visa } from '../entity/visa.entity';
import { VisaRepository } from '../repository/visa.repository';
import { RapidApiService } from './Ivisa.service';
import { SherpaApiService } from './sherpa.service';

@Injectable()
export class VisaService implements BaseService<Visa> {
  private logger: Logger;
  constructor(
    @Inject() private readonly sherpaApiService: SherpaApiService,
    @Inject() private readonly rapidApiService: RapidApiService,
  ) {
    this.logger = new Logger(VisaService.name);
  }
  @Inject()
  private readonly visaRepository: VisaRepository;

  async create(entity: Visa): Promise<Visa> {
    try {
      const visa = this.visaRepository.create(entity);
      return await this.visaRepository.save(visa);
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async findAll(): Promise<Visa[]> {
    try {
      return await this.visaRepository.findAll();
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async update(id: string, entity: Partial<Visa>): Promise<Visa> {
    try {
      await this.visaRepository.findOneAndUpdate({ id }, entity);
      return await this.findById(id.toString());
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.visaRepository.delete({ id });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<Visa | null> {
    try {
      return await this.visaRepository.findOne({ where: { id: id } });
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async submitApplication(dto: VisaApplicationDto): Promise<Visa> {
    //implementation of external API call to submit application
    // let externalResponse: any;
    try {
      const application = this.visaRepository.create({
        ...dto,
        status: VisaStatus.SUBMITTED,
        provider: 'visa-provider', // Replace with actual provider
        trackingUrl: 'https://visa-provider.com/track/' + crypto.randomUUID(),
        referenceNumber: 'EVA-' + new Date().getTime(),
      });
      return await this.create(application);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async updateApplication(
    dto: VisaApplicationDto,
    applicationId: string,
  ): Promise<Visa> {
    try {
      const application = await this.getApplication(applicationId, null);
      if (!application) {
        throw new Error('Application not found');
      }

      // Update external application
      let externalResponse: any;
      // if (application.provider === 'ivisa') {
      //   externalResponse = await this.updateIVisaApplication(dto, application.externalId);
      // } else {
      //   externalResponse = await this.updateVfsGlobalApplication(dto, application.externalId);
      // }

      // Update local database
      const updatedApplication = {
        ...dto,
        status: externalResponse.status,
      };

      await this.update(applicationId, updatedApplication);
      return await this.findById(applicationId);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getAllApplications(
    query: PaginatedQuery,
    user: User,
  ): Promise<{ data: Visa[]; pagination: any }> {
    try {
      const result = await this.visaRepository.findPaginatedByUser(
        user.email,
        query,
      );
      return result;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getApplication(applicationId: string, user: User): Promise<Visa> {
    try {
      const where: { id: string; email?: string } = { id: applicationId };
      if (user) {
        where.email = user.email;
      }
      return await this.visaRepository.findOne({ where });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async checkApplicationStatus(
    applicationId: string,
    application: Visa,
  ): Promise<any> {
    try {
      let status: VisaStatus = VisaStatus.PENDING;
      // if (application.provider === 'ivisa') {
      //   status = await this.checkIVisaStatus(application.externalId);
      // } else {
      //   status = await this.checkVfsGlobalStatus(application.externalId);
      // }

      // Update local status if changed
      if (status !== application.status) {
        await this.update(applicationId, { status: status });
      }

      return { status };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async cancelApplication(
    applicationId: string,
    application: Visa,
  ): Promise<Visa> {
    try {
      // if (application.provider === 'ivisa') {
      //   await this.cancelIVisaApplication(application.externalId);
      // } else {
      //   await this.cancelVfsGlobalApplication(application.externalId);
      // }

      await this.update(applicationId, { status: VisaStatus.CANCELLED });
      return await this.findById(applicationId);
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async checkEligibility(
    nationality: string,
    destination: string,
    purpose: string,
    origin?: string,

    currency?: string,
    locale?: string,
  ): Promise<any> {
    try {
      try {
        // Try primary API (Sherpa) first
        return await this.sherpaApiService.checkEligibility(
          nationality,
          destination,
          purpose,
          origin,
          currency,
          locale,
        );
      } catch (error) {
        this.logger.error(
          'Primary API (Sherpa) failed, falling back to secondary API',
          error,
        );
        return handleErrorCatch(error);

        // // Fall back to secondary API (RapidAPI)
        // return await this.rapidApiService.checkEligibility(
        //   nationality,
        //   destination,
        //   purpose,
        // );
      }
    } catch (error) {
      return handleErrorCatch(error);
    }
  }

  async getVisaRequirements(
    nationality: string,
    destination: string,
    purpose?: string,
  ): Promise<any> {
    try {
      // Try primary API first
      return await this.sherpaApiService.getVisaRequirements(
        nationality,
        destination,
        purpose,
      );
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getVisaFees(
    nationality: string,
    destination: string,
    visaType: string,
  ): Promise<any> {
    try {
      try {
        // Try primary API first
        return await this.sherpaApiService.getVisaFees(
          nationality,
          destination,
          visaType,
        );
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );

        // Fall back to secondary API
        return await this.rapidApiService.getVisaFees(
          nationality,
          destination,
          visaType,
        );
      }
    } catch (error) {
      return handleErrorCatch(error);
    }
  }
  async getProcessingTime(destination: string, visaType: string): Promise<any> {
    try {
      try {
        return await this.sherpaApiService.getProcessingTime(
          destination,
          visaType,
        );
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );

        // Fall back to secondary API
        return await this.rapidApiService.getProcessingTime(
          destination,
          visaType,
        );
      }
    } catch (error) {
      return handleErrorCatch(error);
    }
  }

  async trackByTrackingNumber(trackingNumber: string): Promise<Visa> {
    try {
      const application = await this.visaRepository.findOne({
        where: {
          referenceNumber: trackingNumber,
        },
      });

      if (!application) {
        throw new Error('Application not found');
      }

      const status = await this.checkApplicationStatus(
        application.id.toString(),
        application,
      );

      return { ...application, ...status };
    } catch (error) {
      return handleErrorCatch(error);
    }
  }
}
