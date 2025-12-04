import { BorrowService } from './borrow.service';
import { BorrowBookDto } from './dto/borrow.dto';
export declare class BorrowController {
    private readonly borrowService;
    constructor(borrowService: BorrowService);
    borrow(borrowBookDto: BorrowBookDto): Promise<{
        id: string;
        userId: string;
        bookId: string;
        borrowedAt: Date;
        returnedAt: Date | null;
        dueDate: Date | null;
    }>;
    returnBook(borrowBookDto: BorrowBookDto): Promise<{
        id: string;
        userId: string;
        bookId: string;
        borrowedAt: Date;
        returnedAt: Date | null;
        dueDate: Date | null;
    }>;
    listBorrowed(userId: string): Promise<({
        book: {
            id: string;
            createdAt: Date;
            title: string;
            isbn: string | null;
            publishedAt: Date | null;
            totalCopies: number;
            availableCopies: number;
            authorId: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        borrowedAt: Date;
        returnedAt: Date | null;
        dueDate: Date | null;
    })[]>;
}
