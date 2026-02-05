import { Body, Controller, Get, HttpException, Post } from "@nestjs/common";
import { UtilityService } from "./utility.service";

type CompleteDto = {
  prompt: string;
  temperature?: number;
};

type TokenizeDto = {
  input: string | string[];
};

type CountTokensDto = {
  input: string;
};

@Controller("chat")
export class UtilityController {
  constructor(private readonly utilityService: UtilityService) {}

  @Post("complete")
  async complete(@Body() body: CompleteDto) {
    if (!body?.prompt || typeof body.prompt !== "string") {
      throw new HttpException("prompt is required", 400);
    }

    const reply = await this.utilityService.complete(
      body.prompt,
      body.temperature,
    );
    return { reply };
  }

  @Post("act")
  async act(@Body() body: any) {
    const result = await this.utilityService.act(body);
    return result;
  }

  @Post("apply-prompt-template")
  async applyPromptTemplate(@Body() body: any) {
    const prompt = await this.utilityService.applyPromptTemplate(body);
    return { prompt };
  }

  @Post("tokenize")
  async tokenize(@Body() body: TokenizeDto) {
    if (!body?.input) {
      throw new HttpException("input is required", 400);
    }

    const tokens = await this.utilityService.tokenize(body.input);
    return { tokens };
  }

  @Post("count-tokens")
  async countTokens(@Body() body: CountTokensDto) {
    if (!body?.input || typeof body.input !== "string") {
      throw new HttpException("input is required", 400);
    }

    const count = await this.utilityService.countTokens(body.input);
    return { count };
  }

  @Get("context-length")
  async getContextLength() {
    const contextLength = await this.utilityService.getContextLength();
    return { contextLength };
  }

  @Get("model-info")
  async getModelInfo() {
    const info = await this.utilityService.getModelInfo();
    return { info };
  }
}
