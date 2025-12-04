import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowBookDto } from './dto/borrow.dto';

@Injectable()
export class BorrowService {
    constructor(private prisma: PrismaService) { }

    async borrow(borrowBookDto: BorrowBookDto) {
        const { userId, bookId } = borrowBookDto;

        // Check if book exists and has available copies
        const book = await this.prisma.book.findUnique({ where: { id: bookId } });
        if (!book) throw new NotFoundException('Book not found');
        if (book.availableCopies <= 0) throw new BadRequestException('Book not available');

        // Create borrow record and update book availability
        // Transaction ensures consistency
        return this.prisma.$transaction(async (prisma) => {
            const borrowRecord = await prisma.borrowRecord.create({
                data: {
                    userId,
                    bookId,
                },
            });

            await prisma.book.update({
                where: { id: bookId },
                data: { availableCopies: { decrement: 1 } },
            });

            return borrowRecord;
        });
    }

    async returnBook(borrowBookDto: BorrowBookDto) {
        const { userId, bookId } = borrowBookDto;

        // Find active borrow record
        const borrowRecord = await this.prisma.borrowRecord.findFirst({
            where: {
                userId,
                bookId,
                returnedAt: null,
            },
        });

        if (!borrowRecord) throw new NotFoundException('Active borrow record not found');

        // Update borrow record and book availability
        return this.prisma.$transaction(async (prisma) => {
            const updatedRecord = await prisma.borrowRecord.update({
                where: { id: borrowRecord.id },
                data: { returnedAt: new Date() },
            });

            await prisma.book.update({
                where: { id: bookId },
                data: { availableCopies: { increment: 1 } },
            });

            return updatedRecord;
        });
    }

    async listBorrowed(userId: string) {
        return this.prisma.borrowRecord.findMany({
            where: { userId },
            include: { book: true },
            orderBy: { borrowedAt: 'desc' },
        });
    }
}
