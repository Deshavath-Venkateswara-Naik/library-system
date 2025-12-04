import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAuthorDto } from './dto/create-author.dto';

@Injectable()
export class AuthorsService {
    constructor(private prisma: PrismaService) { }

    create(createAuthorDto: CreateAuthorDto) {
        return this.prisma.author.create({ data: createAuthorDto });
    }

    findAll() {
        return this.prisma.author.findMany();
    }

    findOne(id: string) {
        return this.prisma.author.findUnique({ where: { id } });
    }

    update(id: string, updateAuthorDto: CreateAuthorDto) {
        return this.prisma.author.update({
            where: { id },
            data: updateAuthorDto,
        });
    }

    remove(id: string) {
        return this.prisma.author.delete({ where: { id } });
    }
}
