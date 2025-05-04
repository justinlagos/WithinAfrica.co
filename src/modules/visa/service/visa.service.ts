import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { VisaStatus } from 'src/libs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { Visa } from '../entity/visa.entity';
import { VisaRepository } from '../repository/visa.repository';
import * as crypto from 'crypto';

@Injectable()
export class VisaService implements BaseService<Visa> {
  private logger: Logger;
  constructor(
    @Inject('PRIMARY_CLIENT') private readonly primaryClient: AxiosInstance,
    @Inject('FALLBACK_CLIENT') private readonly fallbackClient: AxiosInstance,
  ) {
    this.logger = new Logger();
  }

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
  @Inject()
  private readonly visaRepository: VisaRepository;
  async submitApplication(dto: VisaApplicationDto): Promise<Visa> {
    //implementation of external API call to submit application
    // let externalResponse: any;
    try {
      const application = this.visaRepository.create({
        ...dto,
        status: VisaStatus.SUBMITTED,
        trackingUrl: 'https://visa-provider.com/track/' + crypto.randomUUID(),
        referenceNumber: 'EVA-' + new Date().getTime(),
      });
      return await this.visaRepository.save(application);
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
        user.id,
        query,
      );

      return {
        data: result.data,
        pagination: {
          currentPage: result.pagination.page,
          totalPages: Math.ceil(
            result.pagination.total / result.pagination.size,
          ),
          totalItems: result.pagination.total,
        },
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getApplication(applicationId: string, user: User): Promise<Visa> {
    try {
      const where: any = { id: parseInt(applicationId) };
      if (user) {
        where.userId = user.id;
      }

      return await this.visaRepository.findOne({ where });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async checkApplicationStatus(applicationId: string): Promise<any> {
    try {
      const application = await this.getApplication(applicationId, null);
      if (!application) {
        throw new Error('Application not found');
      }

      let status: any;
      // if (application.provider === 'ivisa') {
      //   status = await this.checkIVisaStatus(application.externalId);
      // } else {
      //   status = await this.checkVfsGlobalStatus(application.externalId);
      // }

      // Update local status if changed
      if (status.status !== application.status) {
        await this.update(applicationId, { status: status.status });
      }

      return status;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async cancelApplication(applicationId: string): Promise<void> {
    try {
      const application = await this.getApplication(applicationId, null);
      if (!application) {
        throw new Error('Application not found');
      }

      // if (application.provider === 'ivisa') {
      //   await this.cancelIVisaApplication(application.externalId);
      // } else {
      //   await this.cancelVfsGlobalApplication(application.externalId);
      // }

      await this.update(applicationId, { status: VisaStatus.CANCELLED });
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async checkEligibility(
    nationality: string,
    destination: string,
    purpose: string,
  ): Promise<any> {
    try {
      // Try primary API first
      try {
        const response = await this.primaryClient.get('/eligibility', {
          params: { nationality, destination, purpose },
        });
        return response.data;
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );
        const response = await this.fallbackClient.get('/visa-eligibility', {
          params: { nationality, destination, purpose },
        });
        return response.data;
      }
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getVisaRequirements(
    nationality: string,
    destination: string,
  ): Promise<any> {
    try {
      try {
        const response = await this.primaryClient.get('/requirements', {
          params: { nationality, destination },
        });
        return response.data;
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );
        const response = await this.fallbackClient.get('/visa-requirements', {
          params: { fromCountry: nationality, toCountry: destination },
        });
        return response.data;
      }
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
        const response = await this.primaryClient.get('/fees', {
          params: { nationality, destination, visaType },
        });
        return response.data;
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );
        const response = await this.fallbackClient.get('/fee-calculator', {
          params: { nationality, destination, type: visaType },
        });
        return response.data;
      }
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getProcessingTime(destination: string, visaType: string): Promise<any> {
    try {
      try {
        const response = await this.primaryClient.get('/processing-time', {
          params: { destination, visaType },
        });
        return response.data;
      } catch (error) {
        this.logger.error(
          'Primary API failed, falling back to secondary API',
          error,
        );
        const response = await this.fallbackClient.get('/processing-duration', {
          params: { country: destination, type: visaType },
        });
        return response.data;
      }
    } catch (error) {
      handleErrorCatch(error);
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

      // Update status from external provider
      const status = await this.checkApplicationStatus(
        application.id.toString(),
      );
      return { ...application, ...status };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
