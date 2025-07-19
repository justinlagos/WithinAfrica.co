export declare class PricelineHotelSearchDto {
    pickup_airport_code: string;
    pickup_date: string;
    dropoff_date: string;
    pickup_time?: string;
    dropoff_time?: string;
    currency?: string;
    driver_age?: number;
    campaign_only?: boolean;
    client_ip?: string;
    client_user_agent?: string;
    sid?: string;
    sort?: 'PRICE_ASC' | 'PRICE_DESC' | 'PARTNER_ASC' | 'PARTNER_DESC';
}
