import { Prisma } from '@prisma/client';
import { PrismaService } from './prisma.service';
export declare function runSerializable<T>(prisma: PrismaService, fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T>;
