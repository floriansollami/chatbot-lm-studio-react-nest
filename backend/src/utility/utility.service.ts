import { LLM } from "@lmstudio/sdk";
import { Inject, Injectable } from "@nestjs/common";
import { LM_STUDIO_MODEL } from "../lmstudio/lmstudio.module";

@Injectable()
export class UtilityService {
  constructor(@Inject(LM_STUDIO_MODEL) private readonly model: LLM) {}

  async complete(prompt: string, temperature?: number): Promise<string> {
    throw new Error("Method not implemented.");
  }

  async act(input: unknown) {
    throw new Error("Method not implemented.");
  }

  async applyPromptTemplate(input: unknown): Promise<string> {
    throw new Error("Method not implemented.");
  }

  async tokenize(input: string | string[]) {
    throw new Error("Method not implemented.");
  }

  async countTokens(input: string): Promise<number> {
    throw new Error("Method not implemented.");
  }

  async getContextLength(): Promise<number> {
    throw new Error("Method not implemented.");
  }

  async getModelInfo() {
    throw new Error("Method not implemented.");
  }

  async unload(): Promise<void> {
    throw new Error("Method not implemented.");
  }
}
