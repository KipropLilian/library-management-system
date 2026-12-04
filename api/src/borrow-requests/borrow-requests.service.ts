import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { runSerializable } from '../prisma/transactions';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { QueryBorrowRequestsDto } from './dto/query-borrow-requests.dto';
import { FINE_PER_DAY, LOAN_DAYS } from './borrow-policy';
import { MS_PER_DAY, calculateFine } from './fine-calculator';

// A request in one of these states still holds the patron's place on the book.
const ACTIVE_STATUSES: BorrowStatus[] = [
  BorrowStatus.PENDING,
  BorrowStatus.APPROVED,
  BorrowStatus.BORROWED,
];

// Which status changes a librarian may make. Anything else is rejected.
const ALLOWED_TRANSITIONS: Record<BorrowStatus, BorrowStatus[]> = {
  PENDING: [BorrowStatus.APPROVED, BorrowStatus.REJECTED],
  APPROVED: [BorrowStatus.BORROWED],
  BORROWED: [BorrowStatus.RETURNED],
  RETURNED: [],
  REJECTED: [],
};

const requestInclude = {
  book: { select: { id: true, title: true, author: true } },
  user: { select: { id: true, name: true, email: true } },
} satisfies Prisma.BorrowRequestInclude;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: number, dto: CreateBorrowRequestDto) {
    return runSerializable(this.prisma, async (tx) => {
      const books = await tx.book.findMany({
        where: { id: { in: dto.bookIds } },
        select: { id: true },
      });
      const foundIds = new Set(books.map((b) => b.id));
      const missing = dto.bookIds.filter((id) => !foundIds.has(id));
      if (missing.length > 0) {
        throw new NotFoundException(`Books not found: ${missing.join(', ')}`);
      }

      const active = await tx.borrowRequest.findMany({
        where: { userId, bookId: { in: dto.bookIds }, status: { in: ACTIVE_STATUSES } },
        select: { bookId: true },
      });
      if (active.length > 0) {
        const ids = active.map((a) => a.bookId).join(', ');
        throw new ConflictException(`You already have an active request for book(s): ${ids}`);
      }

      const created = [];
      for (const bookId of dto.bookIds) {
        created.push(
          await tx.borrowRequest.create({
            data: { userId, bookId },
            include: requestInclude,
          }),
        );
      }
      return created;
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: requestInclude,
      orderBy: { requestedAt: 'desc' },
    });
  }

  findAll(query: QueryBorrowRequestsDto) {
    return this.prisma.borrowRequest.findMany({
      where: query.status ? { status: query.status } : undefined,
      include: requestInclude,
      orderBy: { requestedAt: 'desc' },
    });
  }

  update(id: number, dto: UpdateBorrowRequestDto) {
    return runSerializable(this.prisma, async (tx) => {
      const request = await tx.borrowRequest.findUnique({
        where: { id },
        include: { book: { select: { totalCopies: true } } },
      });
      if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

      if (!ALLOWED_TRANSITIONS[request.status].includes(dto.status)) {
        throw new BadRequestException(
          `A ${request.status} request cannot change to ${dto.status}`,
        );
      }

      const now = new Date();
      const data: Prisma.BorrowRequestUpdateInput = { status: dto.status };

      if (dto.status === BorrowStatus.APPROVED) {
        await this.assertCopyAvailable(tx, request.bookId, request.book.totalCopies);
        data.dueDate = dto.dueDate
          ? new Date(dto.dueDate)
          : new Date(now.getTime() + LOAN_DAYS * MS_PER_DAY);
      }

      if (dto.status === BorrowStatus.RETURNED) {
        const returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : now;
        if (returnedAt > now) {
          throw new BadRequestException('returnedAt cannot be in the future');
        }
        // Approval always sets dueDate, so a BORROWED request has one.
        if (!request.dueDate) {
          throw new Error(`Borrow request ${id} is borrowed but has no due date`);
        }
        data.returnedAt = returnedAt;
        data.fineAmount = calculateFine(request.dueDate, returnedAt, FINE_PER_DAY);
      }

      return tx.borrowRequest.update({ where: { id }, data, include: requestInclude });
    });
  }

  // Approved and borrowed requests each hold one copy. Approval is refused when none are free.
  private async assertCopyAvailable(
    tx: Prisma.TransactionClient,
    bookId: number,
    totalCopies: number,
  ) {
    const held = await tx.borrowRequest.count({
      where: { bookId, status: { in: [BorrowStatus.APPROVED, BorrowStatus.BORROWED] } },
    });
    if (held >= totalCopies) {
      throw new ConflictException('No copies are available to approve this request');
    }
  }
}
