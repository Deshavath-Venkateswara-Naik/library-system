import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
export declare class AuthorsController {
    private readonly authorsService;
    constructor(authorsService: AuthorsService);
    create(createAuthorDto: CreateAuthorDto): import(".prisma/client").Prisma.Prisma__AuthorClient<{
        id: string;
        name: string;
        createdAt: Date;
        bio: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        bio: string | null;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__AuthorClient<{
        id: string;
        name: string;
        createdAt: Date;
        bio: string | null;
    }, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateAuthorDto: CreateAuthorDto): import(".prisma/client").Prisma.Prisma__AuthorClient<{
        id: string;
        name: string;
        createdAt: Date;
        bio: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__AuthorClient<{
        id: string;
        name: string;
        createdAt: Date;
        bio: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
