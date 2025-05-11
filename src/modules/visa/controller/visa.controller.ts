import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { VisaApplicationDto } from '../dto/visa-application.dto';
import { VisaService } from '../service/visa.service';
import { CheckEligibilityDto } from '../dto/check-eligibilty.dto';

@Controller({
  path: 'visa',
  version: '1',
})
export class VisaController {
  constructor(private readonly service: VisaService) {}

  @Post('apply')
  // @UseInterceptors(
  //   FileFieldsInterceptor([
  //     { name: 'passportPhoto', maxCount: 1 },
  //     { name: 'passportCopy', maxCount: 1 },
  //     { name: 'additionalDocuments', maxCount: 5 },
  //   ]),
  // )
  async apply(
    @Body() dto: VisaApplicationDto,
    // @UploadedFiles()
    // files: {
    //   passportPhoto?: Express.Multer.File[];
    //   passportCopy?: Express.Multer.File[];
    //   additionalDocuments?: Express.Multer.File[];
    // },
  ) {
    // // Attach files to dto if provided
    // if (files.passportPhoto) {
    //   dto.passportPhotoFile = files.passportPhoto[0];
    // }
    // if (files.passportCopy) {
    //   dto.passportCopyFile = files.passportCopy[0];
    // }
    // if (files.additionalDocuments) {
    //   dto.additionalDocumentFiles = files.additionalDocuments;
    // }

    const visa = await this.service.submitApplication(dto);
    return BaseResponse.successResponse(
      visa,
      'Visa application submitted successfully',
    );
  }

  @Put('update/:applicationId')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'passportPhoto', maxCount: 1 },
      { name: 'passportCopy', maxCount: 1 },
      { name: 'additionalDocuments', maxCount: 5 },
    ]),
  )
  async update(
    @Body() dto: VisaApplicationDto,
    @Param('applicationId') applicationId: string,
    // @UploadedFiles()
    // files: {
    //   passportPhoto?: Express.Multer.File[];
    //   passportCopy?: Express.Multer.File[];
    //   additionalDocuments?: Express.Multer.File[];
    // },
  ) {
    // Attach files to dto if provided
    // if (files.passportPhoto) {
    //   dto.passportPhotoFile = files.passportPhoto[0];
    // }
    // if (files.passportCopy) {
    //   dto.passportCopyFile = files.passportCopy[0];
    // }
    // if (files.additionalDocuments) {
    //   dto.additionalDocumentFiles = files.additionalDocuments;
    // }

    const visa = await this.service.updateApplication(dto, applicationId);
    return BaseResponse.successResponse(
      visa,
      'Visa application updated successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get('get-all')
  async getAllApplications(
    @Query() query: PaginatedQuery,
    @CurrentUser() user: User,
  ): Promise<PaginatedResponse<any[]>> {
    const data = await this.service.getAllApplications(query, user);
    return PaginatedResponse.successResponse(
      data.data,
      data.pagination,
      'Visa applications retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get('get-application/:applicationId')
  async getApplication(
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: User,
  ) {
    const data = await this.service.getApplication(applicationId, user);
    return BaseResponse.successResponse(
      data,
      'Visa application retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get('check-status/:applicationId')
  async checkStatus(
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: User,
  ) {
    const application = await this.service.getApplication(applicationId, user);
    if (!application) {
      return BaseResponse.errorResponse('Application not found', 404);
    }
    const status = await this.service.checkApplicationStatus(
      applicationId,
      application,
    );
    return BaseResponse.successResponse(
      status,
      'Application status retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Post('cancel/:applicationId')
  @HttpCode(200)
  async cancel(
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: User,
  ) {
    const application = await this.service.getApplication(applicationId, user);
    if (!application) {
      return BaseResponse.errorResponse('Application not found', 404);
    }

    const canceledApplication = await this.service.cancelApplication(
      applicationId,
      application,
    );
    return BaseResponse.successResponse(
      canceledApplication,
      'Visa application cancelled successfully',
    );
  }

  @Get('check-eligibility')
  async checkEligibility(@Query() checkEligibilityDto: CheckEligibilityDto) {
    const {
      nationality,
      destination,
      purpose,
      origin,

      currency,
      locale,
    } = checkEligibilityDto;

    const isEligible = await this.service.checkEligibility(
      nationality,
      destination,
      purpose,
      origin,

      currency,
      locale,
    );
    return BaseResponse.successResponse(
      isEligible,
      'Eligibility check completed',
    );
  }

  @Get('requirements')
  async getRequirements(
    @Query('nationality') nationality: string,
    @Query('destination') destination: string,
    @Query('purpose') purpose?: string,
  ) {
    const requirements = await this.service.getVisaRequirements(
      nationality,
      destination,
      purpose,
    );
    return BaseResponse.successResponse(
      requirements,
      'Visa requirements retrieved successfully',
    );
  }

  @Get('fees')
  async getFees(
    @Query('nationality') nationality: string,
    @Query('destination') destination: string,
    @Query('type') visaType: string,
  ) {
    const fees = await this.service.getVisaFees(
      nationality,
      destination,
      visaType,
    );
    return BaseResponse.successResponse(
      fees,
      'Visa fees retrieved successfully',
    );
  }

  @Get('processing-time')
  async getProcessingTime(
    @Query('destination') destination: string,
    @Query('type') visaType: string,
  ) {
    const processingTime = await this.service.getProcessingTime(
      destination,
      visaType,
    );
    return BaseResponse.successResponse(
      processingTime,
      'Processing time retrieved successfully',
    );
  }

  // @UseGuards(AuthGuard)
  // @Post('upload-documents/:applicationId')
  // @UseInterceptors(FileFieldsInterceptor([{ name: 'documents', maxCount: 10 }]))
  // async uploadDocuments(
  //   @Param('applicationId') applicationId: string,
  //   @UploadedFiles()
  //   files: {
  //     documents?: Express.Multer.File[];
  //   },
  //   @CurrentUser() user: User,
  // ) {
  //   const application = await this.service.getApplication(applicationId, user);
  //   if (!application) {
  //     return BaseResponse.errorResponse('Application not found', 404);
  //   }

  //   const result = await this.service.uploadDocuments(
  //     applicationId,
  //     files.documents,
  //   );
  //   return BaseResponse.successResponse(
  //     result,
  //     'Documents uploaded successfully',
  //   );
  // }

  // @UseGuards(AuthGuard)
  // @Get('download-visa/:applicationId')
  // async downloadVisa(
  //   @Param('applicationId') applicationId: string,
  //   @CurrentUser() user: User,
  // ) {
  //   const application = await this.service.getApplication(applicationId, user);
  //   if (!application) {
  //     return BaseResponse.errorResponse('Application not found', 404);
  //   }

  //   const visaDocument = await this.service.downloadVisaDocument(applicationId);
  //   return BaseResponse.successResponse(
  //     visaDocument,
  //     'Visa document downloaded successfully',
  //   );
  // }

  @UseGuards(AuthGuard)
  @Get('track/:trackingNumber')
  async trackByTrackingNumber(@Param('trackingNumber') trackingNumber: string) {
    const application =
      await this.service.trackByTrackingNumber(trackingNumber);
    return BaseResponse.successResponse(
      application,
      'Application tracked successfully',
    );
  }
}
