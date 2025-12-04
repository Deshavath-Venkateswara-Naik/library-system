import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { BorrowBookDto } from './dto/borrow.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('borrow')
@Controller()
export class BorrowController {
    constructor(private readonly borrowService: BorrowService) { }

    @Post('borrow')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Borrow a book (Protected)' })
    borrow(@Body() borrowBookDto: BorrowBookDto) {
        return this.borrowService.borrow(borrowBookDto);
    }

    @Post('return')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Return a book (Protected)' })
    returnBook(@Body() borrowBookDto: BorrowBookDto) {
        return this.borrowService.returnBook(borrowBookDto);
    }

    @Get('users/:userId/borrowed')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'List borrowed books for user (Protected)' })
    listBorrowed(@Param('userId') userId: string) {
        return this.borrowService.listBorrowed(userId);
    }
}
