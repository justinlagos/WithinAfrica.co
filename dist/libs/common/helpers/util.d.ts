export declare const handleErrorCatch: (err: any) => never;
export declare const decodeBase64Image: (base64String: string) => {
    buffer: Buffer;
    mimetype: string;
};
export declare const convertToHighestCurrencyDenomination: (amount: number) => number;
export declare const convertToLowestCurrencyDenomination: (amount: number) => number;
export declare const generateOTP: () => string;
export declare const generateRandomString: (length: number) => string;
export declare const generateRandomNumber: (length: number) => string;
export declare const isValidEmail: (email: string) => boolean;
export declare const isValidPhoneNumber: (phoneNumber: string) => boolean;
export declare const isValidUrl: (url: string) => boolean;
export declare const isValidDate: (dateString: string) => boolean;
export declare const isValidTime: (timeString: string) => boolean;
export declare const isValidDateTime: (dateTimeString: string) => boolean;
export declare const serializeObject: (object: any) => string;
export declare function validateDto<T>(DtoClass: new () => T, obj: any): Promise<T>;
export declare const getRegionFromCountryCode: (code: string) => string;
export declare const countryToCurrencyMap: Record<string, string>;
export declare const countryMetaMap: {
    AO: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    BI: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    BJ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    BF: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    BW: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CF: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CI: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CM: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CD: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    CV: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    DJ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    DZ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    EG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    EH: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ER: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ET: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GA: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GH: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GM: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GN: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GQ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    GW: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    KE: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    KM: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    LR: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    LS: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    LY: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ML: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MR: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MU: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MA: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MW: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    MZ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    NA: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    NE: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    NG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    RW: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SC: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SD: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SL: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SN: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SO: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SS: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ST: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    SZ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    TD: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    TG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    TN: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    TZ: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    UG: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ZA: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ZM: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
    ZW: {
        name: string;
        region: string;
        costs: {
            budget: number;
            mid: number;
            luxury: number;
        };
    };
};
export declare const travelMetaMap: {
    BJ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GW: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    TG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SD: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ST: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SL: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    TN: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    UG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CF: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    NG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SN: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SC: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SS: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SO: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GH: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ZM: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    KE: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ZA: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    DZ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    AO: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    BW: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    BF: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    BI: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CM: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CV: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    TD: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    KM: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CD: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    DJ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    EG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GQ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ER: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    SZ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ET: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GA: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GM: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    GN: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    TZ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    LY: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    LS: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    LR: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MG: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MW: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ML: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MR: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MU: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MA: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    MZ: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    NA: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    NE: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    ZW: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    CI: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
    RW: {
        name: string;
        bestTime: string;
        climate: string;
        drySeason: string;
        rainySeason: string;
        costOfLiving: {
            level: string;
            hotel: number;
            meal: number;
            transport: number;
            activities: number;
        };
    };
};
export declare function getTravelMeta(input: string): {
    name: string;
    capital: string;
    currencyCode: string;
    currencySymbol: string;
    languages: string[];
    topCities: string[];
    regions: {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[] | {
        name: string;
        shortCode: string;
    }[];
    states: {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[] | {
        name: string;
        isoCode: string;
        latitude: string;
        longitude: string;
    }[];
    travelMeta: any;
    costs: any;
};
export declare function resolveCountryCode(input: string): string | null;
export declare function generateExcerpt(content: string, wordLimit?: number): string;
