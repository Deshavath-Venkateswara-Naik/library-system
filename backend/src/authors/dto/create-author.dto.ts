import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAuthorDto {
    @ApiProperty({ example: 'J.K. Rowling' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'British author...', required: false })
    @IsOptional()
    @IsString()
    bio?: string;
}
