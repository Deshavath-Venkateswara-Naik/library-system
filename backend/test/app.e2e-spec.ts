import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('AppController (e2e)', () => {
    let app: INestApplication;
    let prisma: PrismaService;
    let jwtToken: string;
    let userId: string;
    let bookId: string;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new ValidationPipe());
        await app.init();

        prisma = app.get(PrismaService);

        // Clean db slightly or ensure unique data
        // For simplicity, we'll create fresh data for the test
    });

    afterAll(async () => {
        // Cleanup
        if (userId) await prisma.user.delete({ where: { id: userId } });
        if (bookId) await prisma.book.delete({ where: { id: bookId } });
        await app.close();
    });

    it('/auth/register (POST)', async () => {
        const email = `test_${Date.now()}@example.com`;
        const response = await request(app.getHttpServer())
            .post('/auth/register')
            .send({
                email: email,
                name: 'Test User',
                password: 'password123',
            })
            .expect(201);

        expect(response.body).toHaveProperty('access_token');
        jwtToken = response.body.access_token;

        // Decode token to get ID or fetch from DB
        const user = await prisma.user.findUnique({ where: { email } });
        userId = user.id;
    });

    it('/auth/login (POST)', async () => {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        return request(app.getHttpServer())
            .post('/auth/login')
            .send({
                email: user.email,
                password: 'password123',
            })
            .expect(201)
            .expect((res) => {
                expect(res.body).toHaveProperty('access_token');
            });
    });

    it('Borrow Flow', async () => {
        // 1. Create an Author and Book as Admin (or just create via Prisma for test setup)
        const author = await prisma.author.create({
            data: { name: 'Test Author' },
        });

        const book = await prisma.book.create({
            data: {
                title: 'Test Book',
                authorId: author.id,
                totalCopies: 5,
                availableCopies: 5,
            },
        });
        bookId = book.id;

        // 2. Borrow Book
        await request(app.getHttpServer())
            .post('/borrow')
            .set('Authorization', `Bearer ${jwtToken}`)
            .send({ userId, bookId })
            .expect(201);

        // 3. Check Availability
        const bookAfterBorrow = await prisma.book.findUnique({ where: { id: bookId } });
        expect(bookAfterBorrow.availableCopies).toBe(4);

        // 4. Return Book
        await request(app.getHttpServer())
            .post('/return')
            .set('Authorization', `Bearer ${jwtToken}`)
            .send({ userId, bookId })
            .expect(201);

        // 5. Check Availability
        const bookAfterReturn = await prisma.book.findUnique({ where: { id: bookId } });
        expect(bookAfterReturn.availableCopies).toBe(5);

        // Cleanup author
        await prisma.author.delete({ where: { id: author.id } });
    });
});
