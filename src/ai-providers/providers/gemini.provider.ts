import { Injectable } from '@nestjs/common';
import { AiProvider } from '../ai-provider.interface';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiProvider extends AiProvider {
  constructor(config: ConfigService) {
    super(config, 'GEMINI_ENDPOINT');
  }
  async generateImage(prompt: string, file: Express.Multer.File): Promise<any> {
    // logic call API
    //TODO
    return { url: 'https://gemini.generated/image.png' };
  }
}

