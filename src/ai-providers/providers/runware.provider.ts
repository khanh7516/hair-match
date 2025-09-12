import { Injectable } from '@nestjs/common';
import { AiProvider } from '../ai-provider.interface';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RunwareProvider extends AiProvider {
  constructor(config: ConfigService) {
    super(config, 'RUNWARE_ENDPOINT');
  }
  
  async generateImage(prompt: string, file: Express.Multer.File): Promise<any> {
    // logic call Runware API
    //TODO
    return { url: 'https://runware.generated/image.png' };
  }
}
