export class CreatePersonalTipDto {
  title: string;
  content: string;
  country: string;
  countryCode: string;
  category?: string; // optional tag: 'checklist', 'language', etc.
}
