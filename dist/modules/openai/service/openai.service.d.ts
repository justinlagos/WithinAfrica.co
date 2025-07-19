import { AxiosInstance } from 'axios';
export declare class OpenAiService {
    private readonly primaryClient;
    private readonly fallbackClient;
    private readonly logger;
    constructor(primaryClient: AxiosInstance, fallbackClient: AxiosInstance);
    askChatGPT(prompt: string): Promise<string>;
}
