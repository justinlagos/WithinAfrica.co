import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { ExtraToolkitService } from '../service/extra-toolkit.service';
import { ToolkitService } from '../service/toolkit.service';

@Controller({
  path: 'toolkit',
  version: '1',
})
export class ToolkitController {
  constructor(
    private readonly toolkitService: ToolkitService,
    private readonly extraToolkitService: ExtraToolkitService,
  ) {}

  @Get('country/:countryCode/download')
  async downloadToolkit(
    @Param('countryCode') countryCode: string,
    @Res() res: Response,
  ) {
    return await this.toolkitService.generateToolkitPDF(countryCode, res);
  }

  @Post('country/:countryCode/email')
  async emailToolkit(
    @Param('countryCode') countryCode: string,
    @Body() emailDto: EmailToolkitDto,
  ) {
    const result = await this.toolkitService.emailToolkit(
      countryCode,
      emailDto,
    );
    return BaseResponse.successResponse(
      result,
      `Travel toolkit for ${countryCode} sent to ${emailDto.email}`,
    );
  }
}
