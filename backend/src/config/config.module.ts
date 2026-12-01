import { Global, Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import configuration from './configuration';
import { AiConfigService } from './ai-config.service';

@Global()
@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ['.env', '../.env'],
      load: [configuration],
    }),
  ],
  providers: [AiConfigService],
  exports: [AiConfigService, NestConfigModule],
})
export class ConfigModule {}
