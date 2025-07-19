import { VisaPurpose } from 'src/libs/common';
export declare class VisaApplicationDto {
    userId?: string;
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
    passportPhotoFile?: any;
    passportCopyFile?: any;
    additionalDocumentFiles?: any[];
}
