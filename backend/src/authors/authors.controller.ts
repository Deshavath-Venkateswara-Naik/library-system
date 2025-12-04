import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
    constructor(private readonly authorsService: AuthorsService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create author (Protected)' })
    create(@Body() createAuthorDto: CreateAuthorDto) {
        return this.authorsService.create(createAuthorDto);
    }

    @Get()
    @ApiOperation({ summary: 'List all authors' })
    findAll() {
        return this.authorsService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get author by ID' })
    findOne(@Param('id') id: string) {
        return this.authorsService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Update author (Protected)' })
    update(@Param('id') id: string, @Body() updateAuthorDto: CreateAuthorDto) {
        return this.authorsService.update(id, updateAuthorDto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Delete author (Protected)' })
    remove(@Param('id') id: string) {
        return this.authorsService.remove(id);
    }
}
