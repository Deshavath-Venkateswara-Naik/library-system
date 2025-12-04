import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    create(createBookDto: CreateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        createdAt: Date;
        title: string;
        isbn: string | null;
        publishedAt: Date | null;
        totalCopies: number;
        availableCopies: number;
        authorId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(query: any): Promise<{
        data: ({
            author: {
                id: string;
                name: string;
                createdAt: Date;
                bio: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            title: string;
            isbn: string | null;
            publishedAt: Date | null;
            totalCopies: number;
            availableCopies: number;
            authorId: string;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            pages: number;
        };
    }>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        author: {
            id: string;
            name: string;
            createdAt: Date;
            bio: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        title: string;
        isbn: string | null;
        publishedAt: Date | null;
        totalCopies: number;
        availableCopies: number;
        authorId: string;
    }, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateBookDto: CreateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        createdAt: Date;
        title: string;
        isbn: string | null;
        publishedAt: Date | null;
        totalCopies: number;
        availableCopies: number;
        authorId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        createdAt: Date;
        title: string;
        isbn: string | null;
        publishedAt: Date | null;
        totalCopies: number;
        availableCopies: number;
        authorId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
