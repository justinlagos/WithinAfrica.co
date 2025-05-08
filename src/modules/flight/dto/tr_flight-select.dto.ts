import { IsString } from 'class-validator';

export class FlightSelectDto {
  @IsString()
  searchId: string;

  @IsString()
  selectedOfferId: string; 
}
