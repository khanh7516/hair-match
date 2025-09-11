import { IsNotEmpty, IsIn } from 'class-validator';

export class StylePreviewDto {
    @IsNotEmpty({ message: 'desiredLook is required' })
    @IsIn(['cute', 'cool', 'formal'], {
        message: 'desiredLook must be one of: cute, cool, formal'
    })
    desiredLook: string;

    @IsNotEmpty({ message: 'gender is required' })
    @IsIn(['male', 'female', 'other'], {
        message: 'gender must be one of: male, female, other'
    })
    gender: string;
}