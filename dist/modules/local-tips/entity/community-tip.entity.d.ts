export declare class CommunityTip {
    id: string;
    countryCode: string;
    topic: 'SAFETY' | 'FOOD' | 'TRANSPORT' | 'COMMS' | 'CUSTOMS' | 'GENERAL';
    content: string;
    submittedBy: string;
    createdAt: Date;
    isVerified: boolean;
}
