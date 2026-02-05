import { Inject, Module, OnApplicationShutdown } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { LMStudioClient, LLM } from "@lmstudio/sdk";

export const LM_STUDIO_CLIENT = "LM_STUDIO_CLIENT";
export const LM_STUDIO_MODEL = "LM_STUDIO_MODEL";

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: LM_STUDIO_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const clientIdentifier =
          config.get<string>("LM_STUDIO_CLIENT_IDENTIFIER") || "my-app";
        const clientPasskey =
          config.get<string>("LM_STUDIO_CLIENT_PASSKEY") || "super-secret";
        return new LMStudioClient({ clientIdentifier, clientPasskey });
      },
    },
    {
      provide: LM_STUDIO_MODEL,
      inject: [LM_STUDIO_CLIENT, ConfigService],
      useFactory: async (
        client: LMStudioClient,
        config: ConfigService,
      ): Promise<LLM> => {
        const modelName = config.getOrThrow<string>("LM_STUDIO_MODEL");
        return client.llm.model(modelName);
      },
    },
  ],
  exports: [LM_STUDIO_CLIENT, LM_STUDIO_MODEL],
})
export class LmStudioModule implements OnApplicationShutdown {
  constructor(
    @Inject(LM_STUDIO_MODEL) private readonly model: LLM,
    @Inject(LM_STUDIO_CLIENT) private readonly client: LMStudioClient,
  ) {}

  async onApplicationShutdown() {
    await this.model.unload();
    await this.client[Symbol.asyncDispose]?.();
  }
}
