import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
    @ApiProperty({ example: 'The Great Gatsby' })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({ example: '978-3-16-148410-0', required: false })
    @IsOptional()
    @IsString()
    isbn?: string;

    @ApiProperty({ example: 'uuid-of-author' })
    @IsNotEmpty()
    @IsString()
    authorId: string;

    @ApiProperty({ example: 10 })
    @IsInt()
    @Min(0)
    totalCopies: number;
}
