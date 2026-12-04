import type { AuthedRequest } from '../auth/authed-request';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { QueryBorrowRequestsDto } from './dto/query-borrow-requests.dto';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: AuthedRequest, dto: CreateBorrowRequestDto): Promise<({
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
        fineAmount: import("@prisma/client/runtime/library").Decimal;
        userId: number;
        bookId: number;
    })[]>;
    findMine(req: AuthedRequest): import("@prisma/client").Prisma.PrismaPromise<({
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
        fineAmount: import("@prisma/client/runtime/library").Decimal;
        userId: number;
        bookId: number;
    })[]>;
    findAll(query: QueryBorrowRequestsDto): import("@prisma/client").Prisma.PrismaPromise<({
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
        fineAmount: import("@prisma/client/runtime/library").Decimal;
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
        fineAmount: import("@prisma/client/runtime/library").Decimal;
        userId: number;
        bookId: number;
    }>;
}
