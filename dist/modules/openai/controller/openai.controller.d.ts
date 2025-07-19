import { BaseResponse } from 'src/libs/core/base/base.response';
import { OpenAiService } from '../service/openai.service';
export declare class OpenAiController {
    private readonly openAiService;
    constructor(openAiService: OpenAiService);
    generate(body: {
        prompt: string;
    }): Promise<BaseResponse<{
        prompt: string;
        response: string;
    }>>;
}
