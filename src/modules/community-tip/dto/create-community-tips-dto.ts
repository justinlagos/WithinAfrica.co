import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCommunityTipDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsNotEmpty()
  country: string;

  @IsString()
  countryCode?: string;
}
export class CreatePersonalTipDto {
  title: string;
  content: string;
  country: string;
  countryCode: string;
  category?: string; // optional tag: 'checklist', 'language', etc.
}
