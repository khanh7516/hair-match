import { Injectable, BadRequestException } from '@nestjs/common';
import { StylePreviewDto } from './dto/style-preview.dto';

@Injectable()
export class UploadService {
    async processStylePreview(file: Express.Multer.File, body: StylePreviewDto): Promise<{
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

        // Return raw data - let global interceptor handle response formatting
        return {
            imageReceived: !!file,
            desiredLook,
            gender,
            timestamp: new Date().toISOString(),
        };
    }
}