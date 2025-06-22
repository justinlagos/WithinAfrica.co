import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { ToolkitService } from '../service/toolkit.service';
import { ToolkitDataPopulator } from '../service/toolkit-data-populator.service';
import {
  findCountryByName,
  findCountryByCode,
} from 'src/libs/common/countries/african-countries';

@Controller({
  path: 'toolkit',
  version: '1',
})
export class ToolkitController {
  constructor(
    private readonly toolkitService: ToolkitService,
    private readonly toolkitDataPopulator: ToolkitDataPopulator,
  ) {}

  @Get('country/download/:country')
  async downloadToolkit(
    @Param('country') country: string,
    @Res() res: Response,
  ) {
    // Resolve country name and code from identifier
    const { countryName, countryCode } = this.resolveCountryIdentifier(country);

    return await this.toolkitService.generateToolkitPDF(
      countryName,
      countryCode,
      res,
    );
  }

  @Post('country/email')
  async emailToolkit(@Body() emailDto: EmailToolkitDto) {
    // Resolve country name and code from identifier
    const { countryName, countryCode } = this.resolveCountryIdentifier(
      emailDto.country,
    );

    const result = await this.toolkitService.emailToolkit(
      countryName,
      countryCode,
      emailDto,
    );
    return BaseResponse.successResponse(
      result,
      `Travel toolkit for ${countryName} sent to ${emailDto.email}`,
    );
  }

  /**
   * Resolves country identifier (name or code) to country name and code
   */
  private resolveCountryIdentifier(identifier: string): {
    countryName: string;
    countryCode: string;
  } {
    if (!identifier) {
      throw new Error('Country identifier is required');
    }

    const cleanIdentifier = identifier.trim();

    // Try to find by country code first (if it's 2-3 characters)
    if (cleanIdentifier.length <= 3) {
      const countryByCode = findCountryByCode(cleanIdentifier.toUpperCase());
      if (countryByCode) {
        return {
          countryName: countryByCode.name,
          countryCode: countryByCode.alpha2,
        };
      }
    }

    // Try to find by country name
    const countryByName = findCountryByName(cleanIdentifier);
    if (countryByName) {
      return {
        countryName: countryByName.name,
        countryCode: countryByName.alpha2,
      };
    }

    // If not found, assume it's a country name and create basic country code
    const assumedCountryCode = cleanIdentifier.substring(0, 2).toUpperCase();

    return {
      countryName: this.capitalizeCountryName(cleanIdentifier),
      countryCode: assumedCountryCode,
    };
  }

  private capitalizeCountryName(name: string): string {
    return name
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
