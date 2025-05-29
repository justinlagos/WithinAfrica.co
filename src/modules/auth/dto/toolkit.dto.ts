import { ApiProperty } from '@nestjs/swagger';
import { ToolkitType } from '../entity/user-toolkit.entity';
import { IsEnum, IsOptional, IsString, IsUrl } from 'class-validator';

export class ToolkitDto {
    @ApiProperty({example: 'Title',required: true,})
    @IsString()  
    @IsOptional()
    id: string;
  
   @ApiProperty({example: 'Title',required: true,})
    @IsString()    
    title: string;
    
  @ApiProperty({enum: ToolkitType ,required: true,})
    @IsEnum(ToolkitType) 
    type: ToolkitType;
    
    @ApiProperty({example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',required: true,})
    @IsString()    
    description: string;
    
    @ApiProperty({example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' ,required: false,})
    @IsOptional() 
    @IsUrl() 
    downloadUrl?: string;
}