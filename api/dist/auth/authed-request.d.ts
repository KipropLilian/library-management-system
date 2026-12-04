import type { Request } from 'express';
import type { Role } from '@prisma/client';
export type AuthedRequest = Request & {
    user: {
        userId: number;
        email: string;
        role: Role;
    };
};
