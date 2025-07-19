import { Response } from 'express';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
import { ToolkitService } from '../service/toolkit.service';
import { ToolkitDataPopulator } from '../service/toolkit-data-populator.service';
export declare class ToolkitController {
    private readonly toolkitService;
    private readonly toolkitDataPopulator;
    constructor(toolkitService: ToolkitService, toolkitDataPopulator: ToolkitDataPopulator);
    downloadToolkit(country: string, res: Response): Promise<Response<any, Record<string, any>>>;
    emailToolkit(emailDto: EmailToolkitDto): Promise<BaseResponse<{
        success: boolean;
        message: string;
    }>>;
    private resolveCountryIdentifier;
    private capitalizeCountryName;
}
