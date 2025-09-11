import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UploadsModule } from './uploads/uploads.module';
import { StyleModule } from './style/style.module';

@Module({
  imports: [UploadsModule, StyleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
