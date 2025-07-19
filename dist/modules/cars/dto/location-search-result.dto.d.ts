export interface LocationSearchResult {
    id: string;
    name: string;
    type: 'town' | 'street' | 'hotel';
    country: string;
    address?: string;
}
