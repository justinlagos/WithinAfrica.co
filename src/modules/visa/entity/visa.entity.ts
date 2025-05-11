import { VisaPurpose, VisaStatus } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity({ name: 'visa' })
export class Visa extends BaseEntity {
  @Column({ nullable: true })
  userId: string;

  @Column()
  passportCountry: string;

  @Column()
  destinationCountry: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  passportNumber: string;

  @Column()
  nationality: string;

  @Column()
  email: string;

  @Column()
  arrivalDate: Date;

  @Column()
  departureDate: Date;

  @Column()
  accommodationDetails: string;

  @Column()
  purposeOfVisit: VisaPurpose;

  @Column({ default: VisaStatus.PENDING })
  status: VisaStatus;

  @Column({ nullable: true })
  trackingUrl: string;

  @Column({ nullable: true })
  referenceNumber: string;

  @Column({ nullable: true })
  provider: string;
}
