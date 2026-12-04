import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { QueryBorrowRequestsDto } from './dto/query-borrow-requests.dto';
export declare class BorrowRequestsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBorrowRequestDto): Promise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        id: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        requestedAt: Date;
        fineAmount: Prisma.Decimal;
        userId: number;
        bookId: number;
    })[]>;
    findMine(userId: number): Prisma.PrismaPromise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        id: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        requestedAt: Date;
        fineAmount: Prisma.Decimal;
        userId: number;
        bookId: number;
    })[]>;
    findAll(query: QueryBorrowRequestsDto): Prisma.PrismaPromise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        id: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        requestedAt: Date;
        fineAmount: Prisma.Decimal;
        userId: number;
        bookId: number;
    })[]>;
    update(id: number, dto: UpdateBorrowRequestDto): Promise<{
        user: {
            email: string;
            name: string;
            id: number;
        };
        book: {
            id: number;
            title: string;
            author: string;
        };
    } & {
        id: number;
        status: import("@prisma/client").$Enums.BorrowStatus;
        dueDate: Date | null;
        returnedAt: Date | null;
        requestedAt: Date;
        fineAmount: Prisma.Decimal;
        userId: number;
        bookId: number;
    }>;
    private assertCopyAvailable;
}
