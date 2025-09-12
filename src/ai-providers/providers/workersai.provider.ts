import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AiProvider } from '../ai-provider.interface';

@Injectable()
export class WorkersAiProvider extends AiProvider {
  constructor(config: ConfigService) {
    super(config, 'WORKERS_AI_ENDPOINT');
  }
  
  async generateImage(prompt: string, file: Express.Multer.File): Promise<any> {
    // logic call API
    //TODO
    return { url: 'https://workersai.generated/image.png' };
  }
}
