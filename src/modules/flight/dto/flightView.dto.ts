import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FlightViewDto {
  @ApiProperty({
    description: 'The UniqueID returned by booking',
    example: 'TR47062025',
  })
  @IsString()
  uniqueId: string;

  @IsString()
  user_id: string;

  @IsString()
  user_password: string;
}
