"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding database...');
    const adminPassword = 'adminpassword123';
    const userPassword = 'userpassword123';
    const admin1 = await prisma.user.upsert({
        where: { email: 'admin1@example.com' },
        update: {
            passwordHash: '$2b$10$vxsfF0Bn5CyRQA0sbiJ5NuRHHQ2gX3Af/5izkgEHZM75LD3ezBKHK',
        },
        create: {
            email: 'admin1@example.com',
            name: 'Admin One',
            passwordHash: '$2b$10$vxsfF0Bn5CyRQA0sbiJ5NuRHHQ2gX3Af/5izkgEHZM75LD3ezBKHK',
            role: client_1.Role.ADMIN,
        },
    });
    const admin2 = await prisma.user.upsert({
        where: { email: 'admin2@example.com' },
        update: {
            passwordHash: '$2b$10$vxsfF0Bn5CyRQA0sbiJ5NuRHHQ2gX3Af/5izkgEHZM75LD3ezBKHK',
        },
        create: {
            email: 'admin2@example.com',
            name: 'Admin Two',
            passwordHash: '$2b$10$vxsfF0Bn5CyRQA0sbiJ5NuRHHQ2gX3Af/5izkgEHZM75LD3ezBKHK',
            role: client_1.Role.ADMIN,
        },
    });
    const users = [];
    for (let i = 1; i <= 3; i++) {
        const user = await prisma.user.upsert({
            where: { email: `user${i}@example.com` },
            update: {
                passwordHash: '$2b$10$Fn1Gzcr4uXUqX1YQ2tHx8u38ioDxy/9SLNfWLuOg8GsQkxdg6/jci',
            },
            create: {
                email: `user${i}@example.com`,
                name: `User ${i}`,
                passwordHash: '$2b$10$Fn1Gzcr4uXUqX1YQ2tHx8u38ioDxy/9SLNfWLuOg8GsQkxdg6/jci',
                role: client_1.Role.USER,
            },
        });
        users.push(user);
    }
    const authorsData = [
        { name: 'J.K. Rowling', bio: 'British author, best known for the Harry Potter series.' },
        { name: 'George R.R. Martin', bio: 'American novelist and short story writer.' },
        { name: 'J.R.R. Tolkien', bio: 'English writer, poet, philologist, and academic.' },
        { name: 'Isaac Asimov', bio: 'American writer and professor of biochemistry.' },
    ];
    const authors = [];
    for (const authorData of authorsData) {
        const author = await prisma.author.create({
            data: authorData,
        });
        authors.push(author);
    }
    const booksData = [
        { title: 'Harry Potter and the Sorcerer\'s Stone', authorIndex: 0, total: 5 },
        { title: 'Harry Potter and the Chamber of Secrets', authorIndex: 0, total: 3 },
        { title: 'A Game of Thrones', authorIndex: 1, total: 4 },
        { title: 'A Clash of Kings', authorIndex: 1, total: 2 },
        { title: 'The Hobbit', authorIndex: 2, total: 6 },
        { title: 'The Fellowship of the Ring', authorIndex: 2, total: 4 },
        { title: 'The Two Towers', authorIndex: 2, total: 3 },
        { title: 'The Return of the King', authorIndex: 2, total: 3 },
        { title: 'Foundation', authorIndex: 3, total: 5 },
        { title: 'I, Robot', authorIndex: 3, total: 4 },
    ];
    for (const bookData of booksData) {
        await prisma.book.create({
            data: {
                title: bookData.title,
                authorId: authors[bookData.authorIndex].id,
                totalCopies: bookData.total,
                availableCopies: bookData.total,
            },
        });
    }
    console.log('Seeding completed.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map