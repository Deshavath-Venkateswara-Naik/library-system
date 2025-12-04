import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
    constructor(private prisma: PrismaService) { }

    create(createBookDto: CreateBookDto) {
        return this.prisma.book.create({
            data: {
                ...createBookDto,
                availableCopies: createBookDto.totalCopies,
            },
        });
    }

    async findAll(query: any) {
        const { authorId, search, available, page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;
        const take = Number(limit);

        const where: any = {};

        if (authorId) {
            where.authorId = authorId;
        }

        if (search) {
            where.title = { contains: search, mode: 'insensitive' };
        }

        if (available === 'true') {
            where.availableCopies = { gt: 0 };
        }

        const [books, total] = await Promise.all([
            this.prisma.book.findMany({
                where,
                skip,
                take,
                include: { author: true },
            }),
            this.prisma.book.count({ where }),
        ]);

        return {
            data: books,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / limit),
            },
        };
    }

    findOne(id: string) {
        return this.prisma.book.findUnique({
            where: { id },
            include: { author: true },
        });
    }

    update(id: string, updateBookDto: CreateBookDto) {
        return this.prisma.book.update({
            where: { id },
            data: updateBookDto,
        });
    }

    remove(id: string) {
        return this.prisma.book.delete({ where: { id } });
    }
}
