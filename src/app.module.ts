import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UploadsModule } from './uploads/uploads.module';
import { StyleModule } from './style/style.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [CommonModule, UploadsModule, StyleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
