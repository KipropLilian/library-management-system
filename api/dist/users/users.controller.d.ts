import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
export declare class UsersController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    profile(req: Request & {
        user: {
            userId: number;
        };
    }): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        name: string;
        id: number;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
