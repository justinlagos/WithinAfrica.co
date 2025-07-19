import { Response } from 'express';
import { EmailToolkitDto } from '../dto/toolkit-email.dto';
export declare class ToolkitService {
    constructor();
    private readonly toolkitRepository;
    private readonly emailService;
    private readonly userRepository;
    private readonly savedToolkitRepository;
    private readonly toolkitDataPopulator;
    private readonly logoPath;
    private readonly flagsDir;
    private readonly colors;
    private readonly fonts;
    private getAccentColor;
    private testAssets;
    private getCountryCode;
    private getFlagPath;
    private fetchFlagOnline;
    private addLogo;
    private addTextLogo;
    private addFlag;
    private drawCountryCodeBadge;
    generateToolkitPDF(country: string, countryCode: string, res: Response): Promise<Response<any, Record<string, any>>>;
    emailToolkit(country: string, countryCode: string, emailDto: EmailToolkitDto): Promise<{
        success: boolean;
        message: string;
    }>;
    private addCoverPage;
    private addTableOfContents;
    private addSections;
    private addTravelConfidentlyPage;
    private addPageHeader;
    private addSectionHeader;
    private addSectionItem;
    private addPageFooter;
    private generateToolkitBuffer;
    private createGradient;
    private createVerticalGradient;
}
