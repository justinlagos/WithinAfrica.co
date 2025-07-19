import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { CountryToolkit } from '../entity/toolkit.entity';
import { ToolkitRepository } from '../repository/toolkit.repository';
export declare class ToolkitDataPopulator {
    private readonly toolkitRepository;
    private readonly openAiService;
    private readonly logger;
    constructor(toolkitRepository: ToolkitRepository, openAiService: OpenAiService);
    populateCountryToolkit(countryCode: string, countryName: string): Promise<CountryToolkit>;
    private generateSectionWithOpenAI;
    private getVisaSection;
    private getHealthSection;
    private getMoneySection;
    private getCultureSection;
    private getTransportationSection;
    private getPackingSection;
    private getEmergencySection;
    private getLanguageSection;
    private mapDataToItems;
    private createFallbackSection;
    private getCategoryIcon;
}
