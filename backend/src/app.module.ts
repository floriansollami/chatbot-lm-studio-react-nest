import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UtilityModule } from './utility/utility.module';
import { RespondModule } from './respond/respond.module';
import { resolve } from 'node:path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // Monorepo best practice: each app owns its env file.
      // Resolve relative to this module so it works regardless of CWD.
      envFilePath: [resolve(__dirname, '..', '.env'), resolve(__dirname, '..', '.env.local')],
    }),
    UtilityModule,
    RespondModule,
  ],
})
export class AppModule {}
