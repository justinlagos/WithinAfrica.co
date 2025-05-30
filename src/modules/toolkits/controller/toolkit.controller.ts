import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { ToolkitService } from '../service/toolkit.service';

@Controller({
  path: 'toolkit',
  version: '1',
})
export class ToolkitController {
  constructor(private readonly toolkitService: ToolkitService) {}

  @Get('country/download/:country')
  async downloadToolkit(
    @Param('country') country: string,
    @Res() res: Response,
  ) {
    return await this.toolkitService.generateToolkitPDF(country, res);
  }

  @Post('country/email')
  async emailToolkit(@Body() emailDto: EmailToolkitDto) {
    const result = await this.toolkitService.emailToolkit(
      emailDto.country,
      emailDto,
    );
    return BaseResponse.successResponse(
      result,
      `Travel toolkit for ${emailDto.country} sent to ${emailDto.email}`,
    );
  }


  
}
