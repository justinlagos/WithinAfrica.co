import { Controller, Get, Param } from '@nestjs/common';
import { EnumsService } from './emum.service';

@Controller({
  path: 'enums',
  version: '1',
})
export class EnumsController {
  constructor(private readonly enumsService: EnumsService) {}

  @Get()
  getAll() {
    return this.enumsService.getAllEnums();
  }

  @Get(':name')
  getOne(@Param('name') name: string) {
    return this.enumsService.getEnum(name);
  }
}
