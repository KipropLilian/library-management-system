import type { AuthedRequest } from '../auth/authed-request';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(req: AuthedRequest, dto: CreateBookingDto): Promise<{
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
