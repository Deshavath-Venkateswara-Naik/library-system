"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const common_1 = require("@nestjs/common");
const request = require("supertest");
const app_module_1 = require("./../src/app.module");
const prisma_service_1 = require("./../src/prisma/prisma.service");
describe('AppController (e2e)', () => {
    let app;
    let prisma;
    let jwtToken;
    let userId;
    let bookId;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new common_1.ValidationPipe());
        await app.init();
        prisma = app.get(prisma_service_1.PrismaService);
    });
    afterAll(async () => {
        if (userId)
            await prisma.user.delete({ where: { id: userId } });
        if (bookId)
            await prisma.book.delete({ where: { id: bookId } });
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
        await request(app.getHttpServer())
            .post('/borrow')
            .set('Authorization', `Bearer ${jwtToken}`)
            .send({ userId, bookId })
            .expect(201);
        const bookAfterBorrow = await prisma.book.findUnique({ where: { id: bookId } });
        expect(bookAfterBorrow.availableCopies).toBe(4);
        await request(app.getHttpServer())
            .post('/return')
            .set('Authorization', `Bearer ${jwtToken}`)
            .send({ userId, bookId })
            .expect(201);
        const bookAfterReturn = await prisma.book.findUnique({ where: { id: bookId } });
        expect(bookAfterReturn.availableCopies).toBe(5);
        await prisma.author.delete({ where: { id: author.id } });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map