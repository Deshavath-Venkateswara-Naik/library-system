import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BorrowBookDto {
    @ApiProperty({ example: 'uuid-of-user' })
    @IsNotEmpty()
    @IsString()
    userId: string;

    @ApiProperty({ example: 'uuid-of-book' })
    @IsNotEmpty()
    @IsString()
    bookId: string;
}
