import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ChatService } from "./chat.service";
import { ChatController } from "./chat.controller";

@Module({
  imports: [
    ConfigModule,
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const apiKey = config.get<string>("LM_STUDIO_API_KEY");

        return {
          timeout: 20000,
          maxRedirects: 3,
          baseURL: config.getOrThrow<string>("LM_STUDIO_API_URL"),
          headers: apiKey
            ? {
                Authorization: `Bearer ${apiKey}`,
              }
            : undefined,
        };
      },
    }),
  ],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
