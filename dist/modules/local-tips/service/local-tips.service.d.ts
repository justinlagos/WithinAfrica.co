import { ConfigService } from '@nestjs/config';
import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { LocalTips } from '../entity/local-tips.entity';
import { LocalTipsRepository } from '../repository/local-tips.repository';
type GPTField = 'safety' | 'foodNotes' | 'transport' | 'communication' | 'customs';
export declare class LocalTipsService {
    private readonly repository;
    private readonly openAiService;
    private readonly configService;
    private readonly logger;
    private readonly refreshDays;
    constructor(repository: LocalTipsRepository, openAiService: OpenAiService, configService: ConfigService);
    getByCountryCode(input: string, forceRefresh?: boolean): Promise<LocalTips>;
    getFieldFromGPT(countryFullName: string, type: GPTField): Promise<Record<string, string>>;
    regenerateFieldIfInvalid(code: string, field: GPTField, current: Record<string, string>, fullName: string): Promise<Record<string, string>>;
}
export {};
