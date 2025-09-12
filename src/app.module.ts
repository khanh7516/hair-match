import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UploadsModule } from './uploads/uploads.module';
import { StyleModule } from './style/style.module';
import { CommonModule } from './common/common.module';
import { AiProvidersModule } from './ai-providers/ai-providers.module';

@Module({
  imports: [CommonModule, UploadsModule, StyleModule, AiProvidersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
