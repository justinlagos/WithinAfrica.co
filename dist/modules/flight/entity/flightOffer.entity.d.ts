import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class FlightOfferEntity extends BaseEntity {
    searchSessionId: string;
    offerId: string;
    rawOffer: any;
    locations: Record<string, any>;
    carriers: Record<string, string>;
}
export interface RawOfferInsert extends Pick<FlightOfferEntity, 'searchSessionId' | 'offerId' | 'rawOffer' | 'locations' | 'carriers'> {
}
