import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, dto: CreateBookingDto): Promise<{
        space: {
            name: string;
            id: number;
            capacity: number;
        };
    } & {
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        startsAt: Date;
        endsAt: Date;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            email: string;
            name: string;
            id: number;
        };
        space: {
            name: string;
            id: number;
            capacity: number;
        };
    } & {
        id: number;
        createdAt: Date;
        status: import("@prisma/client").$Enums.BookingStatus;
        userId: number;
        spaceId: number;
        startsAt: Date;
        endsAt: Date;
    })[]>;
}
