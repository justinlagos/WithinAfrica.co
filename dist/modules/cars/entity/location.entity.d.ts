import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class LocationEntity extends BaseEntity {
    name: string;
    address: string;
    city: string;
    country: string;
    state?: string;
    zipCode?: string;
    airportCode?: string;
    type: string;
    latitude?: number;
    longitude?: number;
    isActive: boolean;
    description?: string;
    contactPhone?: string;
    contactEmail?: string;
}
