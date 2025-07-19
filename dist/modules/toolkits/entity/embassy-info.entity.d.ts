export declare class EmbassyInfo {
    id: number;
    passportCountry: string;
    destinationCountry: string;
    embassy: string;
    location: string;
    phone: {
        main: string | null;
        emergency: string | null;
    };
    email: string;
    businessHours: string;
    createdAt: Date;
    updatedAt: Date;
}
