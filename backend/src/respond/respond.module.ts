import { Module } from "@nestjs/common";
import { LmStudioModule } from "../lmstudio/lmstudio.module";
import { RespondController } from "./respond.controller";
import { RespondService } from "./respond.service";

@Module({
  imports: [LmStudioModule],
  controllers: [RespondController],
  providers: [RespondService],
})
export class RespondModule {}
