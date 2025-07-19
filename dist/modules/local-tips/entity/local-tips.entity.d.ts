import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class LocalTips extends BaseEntity {
    countryCode: string;
    safety: Record<string, string>;
    transport: Record<string, string>;
    communication: Record<string, string>;
    customs: Record<string, string>;
    foodNotes: Record<string, string>;
}
