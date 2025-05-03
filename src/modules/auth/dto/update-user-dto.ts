import { IsString } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  name: string;

  @IsString()
  email: string;

  @IsString()
  nationality: string;

  @IsString({ each: true })
  travelInterests: string[];

  @IsString()
  profilePicture: string;
}
