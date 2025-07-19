import { VisaPurpose, VisaStatus } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class Visa extends BaseEntity {
    userId: string;
    passportCountry: string;
    destinationCountry: string;
    firstName: string;
    lastName: string;
    passportNumber: string;
    nationality: string;
    email: string;
    arrivalDate: Date;
    departureDate: Date;
    accommodationDetails: string;
    purposeOfVisit: VisaPurpose;
    status: VisaStatus;
    trackingUrl: string;
    referenceNumber: string;
    provider: string;
}
