"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let BorrowService = class BorrowService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async borrow(borrowBookDto) {
        const { userId, bookId } = borrowBookDto;
        const book = await this.prisma.book.findUnique({ where: { id: bookId } });
        if (!book)
            throw new common_1.NotFoundException('Book not found');
        if (book.availableCopies <= 0)
            throw new common_1.BadRequestException('Book not available');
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
    async returnBook(borrowBookDto) {
        const { userId, bookId } = borrowBookDto;
        const borrowRecord = await this.prisma.borrowRecord.findFirst({
            where: {
                userId,
                bookId,
                returnedAt: null,
            },
        });
        if (!borrowRecord)
            throw new common_1.NotFoundException('Active borrow record not found');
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
    async listBorrowed(userId) {
        return this.prisma.borrowRecord.findMany({
            where: { userId },
            include: { book: true },
            orderBy: { borrowedAt: 'desc' },
        });
    }
};
exports.BorrowService = BorrowService;
exports.BorrowService = BorrowService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowService);
//# sourceMappingURL=borrow.service.js.map