import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { StylePreviewDto } from './dto/style-preview.dto';
import { AiProvider } from 'src/ai-providers/ai-provider.interface';

@Injectable()
export class UploadService {
    constructor(
      @Inject('AI_PROVIDERS') private readonly providers: AiProvider[],
    ) {}
    async processStylePreview(file: Express.Multer.File, body: StylePreviewDto, providerName: string): Promise<{
        imageReceived: boolean;
        desiredLook: string;
        gender: string;
        timestamp: string;
    }> {
        // Additional validation to ensure file and body are present
        if (!file) {
            throw new BadRequestException('Image file is required');
        }

        if (!body) {
            throw new BadRequestException('Request body is required');
        }

        // Store validated parameters for future processing
        const { desiredLook, gender } = body;
        const prompt = ``;
        const provider = this.getAiProvider(providerName);
        provider.generateImage(prompt, file);

        // Return raw data - let global interceptor handle response formatting
        return {
            imageReceived: !!file,
            desiredLook,
            gender,
            timestamp: new Date().toISOString(),
        };
    }

    private getAiProvider(providerName: string): AiProvider {
      const provider = this.providers.find((p) =>
        p.constructor.name.toLowerCase().startsWith(providerName.toLowerCase()),
      );
      if (!provider) throw new Error(`Provider ${providerName} not found`);
      return provider;
    }

}