import { Inject, Injectable } from '@nestjs/common';
import { Visa } from '../entity/visa.entity';
import { VisaRepository } from '../repository/visa.repository';
import { BaseService } from 'src/libs/core/base/base.service';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { VisaStatus } from 'src/libs/common';

@Injectable()
export class VisaService implements BaseService<Visa> {
  constructor() {}

  create(entity: Visa): Promise<Visa> {
    throw new Error('Method not implemented.');
  }
  findOne(id: number): Promise<Visa> {
    throw new Error('Method not implemented.');
  }
  findAll(): Promise<Visa[]> {
    throw new Error('Method not implemented.');
  }
  update(id: number, entity: Partial<Visa>): Promise<Visa> {
    throw new Error('Method not implemented.');
  }
  delete(id: number): Promise<void> {
    throw new Error('Method not implemented.');
  }
  findById(id: number): Promise<Visa> {
    throw new Error('Method not implemented.');
  }
  @Inject()
  private readonly visaRepository: VisaRepository;
  async submitApplication(dto: VisaApplicationDto): Promise<Visa> {
    const application = this.visaRepository.create({
      ...dto,
      status: VisaStatus.SUBMITTED,
      trackingUrl: 'https://visa-provider.com/track/' + crypto.randomUUID(),
      referenceNumber: 'EVA-' + new Date().getTime(),
    });
    return await this.visaRepository.save(application);
  }
}
