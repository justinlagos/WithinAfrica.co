import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { ToolkitSection } from '../types/ToolKitSection';
export declare class CountryToolkit extends BaseEntity {
    sections: ToolkitSection[];
    country: string;
    countryCode: string;
    lastRefreshed: Date;
    expiresAt: Date;
    isActive: boolean;
}
