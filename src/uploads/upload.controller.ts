import { Controller, Post, UseInterceptors, UploadedFile, Body, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';
import { StylePreviewDto } from './dto/style-preview.dto';
import { ConfigUtils } from 'src/common/utils/config.utils';
import { ConfigService } from '@nestjs/config';

@Controller()
export class UploadController {
    protected readonly providerName: string;

    constructor(
        private readonly uploadService: UploadService,
        private readonly config: ConfigService
    ) { 
        this.providerName = ConfigUtils.getRequired(config, 'PROVIDER_NAME');
    }

    @Post('style-preview')
    @UseInterceptors(FileInterceptor('image'))
    async createStylePreview(
        @UploadedFile() file: Express.Multer.File,
        @Body() body: StylePreviewDto,
    ) {
        // Validate file presence
        if (!file) {
            throw new BadRequestException('Image file is required');
        }

        // Validate file size (10MB limit)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (file.size > maxSize) {
            throw new BadRequestException('File size must be less than 10MB');
        }

        // Validate file type
        const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        const allowedExtensions = ['jpg', 'jpeg', 'png'];
        
        if (!allowedMimeTypes.includes(file.mimetype)) {
            throw new BadRequestException('Only jpg, png, and jpeg files are supported');
        }

        // Additional validation for file extension
        const fileExtension = file.originalname.split('.').pop()?.toLowerCase();
        if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
            throw new BadRequestException('Only jpg, png, and jpeg files are supported');
        }

        // Validate file has content
        if (file.size === 0) {
            throw new BadRequestException('File cannot be empty');
        }

        const result = await this.uploadService.processStylePreview(file, body, this.providerName);
        
        // Extract raw data from the service response for the interceptor to wrap
        // This handles the current service format until task 6 migrates the service
        if (result && typeof result === 'object' && 'data' in result) {
            return result.data;
        }
        
        // Fallback for when service is migrated to return raw data
        return result;
    }
}