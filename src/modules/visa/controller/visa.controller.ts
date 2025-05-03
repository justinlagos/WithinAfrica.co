import { Body, Controller, Post } from '@nestjs/common';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { VisaService } from '../service/visa.service';

@Controller({
  path: 'visa',
  version: '1',
})
export class VisaCheckerController {
  constructor(private readonly service: VisaService) {}

  @Post('apply')
  async apply(@Body() dto: VisaApplicationDto) {
    return await this.service.submitApplication(dto);
  }
}
