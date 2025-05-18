// src/modules/openai/controller/openai.controller.ts

import { Body, Controller, Post } from '@nestjs/common';
import { OpenAiService } from '../service/openai.service';
import { BaseResponse } from 'src/libs/core/base/base.response';

@Controller({
  path: 'openai',
  version: '1',
})
export class OpenAiController {
  constructor(private readonly openAiService: OpenAiService) {}

  @Post('generate')
  async generate(@Body() body: { prompt: string }) {
    const response = await this.openAiService.askChatGPT(body.prompt);
    return BaseResponse.successResponse(
      { prompt: body.prompt, response },
      'Prompt executed',
    );
  }
}
