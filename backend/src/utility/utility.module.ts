import { Module } from "@nestjs/common";
import { LmStudioModule } from "../lmstudio/lmstudio.module";
import { UtilityService } from "./utility.service";
import { UtilityController } from "./utility.controller";

@Module({
  imports: [LmStudioModule],
  controllers: [UtilityController],
  providers: [UtilityService],
})
export class UtilityModule {}
