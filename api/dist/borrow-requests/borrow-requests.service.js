"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowRequestsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const transactions_1 = require("../prisma/transactions");
const borrow_policy_1 = require("./borrow-policy");
const fine_calculator_1 = require("./fine-calculator");
const ACTIVE_STATUSES = [
    client_1.BorrowStatus.PENDING,
    client_1.BorrowStatus.APPROVED,
    client_1.BorrowStatus.BORROWED,
];
const ALLOWED_TRANSITIONS = {
    PENDING: [client_1.BorrowStatus.APPROVED, client_1.BorrowStatus.REJECTED],
    APPROVED: [client_1.BorrowStatus.BORROWED],
    BORROWED: [client_1.BorrowStatus.RETURNED],
    RETURNED: [],
    REJECTED: [],
};
const requestInclude = {
    book: { select: { id: true, title: true, author: true } },
    user: { select: { id: true, name: true, email: true } },
};
let BorrowRequestsService = class BorrowRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(userId, dto) {
        return (0, transactions_1.runSerializable)(this.prisma, async (tx) => {
            const books = await tx.book.findMany({
                where: { id: { in: dto.bookIds } },
                select: { id: true },
            });
            const foundIds = new Set(books.map((b) => b.id));
            const missing = dto.bookIds.filter((id) => !foundIds.has(id));
            if (missing.length > 0) {
                throw new common_1.NotFoundException(`Books not found: ${missing.join(', ')}`);
            }
            const active = await tx.borrowRequest.findMany({
                where: { userId, bookId: { in: dto.bookIds }, status: { in: ACTIVE_STATUSES } },
                select: { bookId: true },
            });
            if (active.length > 0) {
                const ids = active.map((a) => a.bookId).join(', ');
                throw new common_1.ConflictException(`You already have an active request for book(s): ${ids}`);
            }
            const created = [];
            for (const bookId of dto.bookIds) {
                created.push(await tx.borrowRequest.create({
                    data: { userId, bookId },
                    include: requestInclude,
                }));
            }
            return created;
        });
    }
    findMine(userId) {
        return this.prisma.borrowRequest.findMany({
            where: { userId },
            include: requestInclude,
            orderBy: { requestedAt: 'desc' },
        });
    }
    findAll(query) {
        return this.prisma.borrowRequest.findMany({
            where: query.status ? { status: query.status } : undefined,
            include: requestInclude,
            orderBy: { requestedAt: 'desc' },
        });
    }
    update(id, dto) {
        return (0, transactions_1.runSerializable)(this.prisma, async (tx) => {
            const request = await tx.borrowRequest.findUnique({
                where: { id },
                include: { book: { select: { totalCopies: true } } },
            });
            if (!request)
                throw new common_1.NotFoundException(`Borrow request ${id} not found`);
            if (!ALLOWED_TRANSITIONS[request.status].includes(dto.status)) {
                throw new common_1.BadRequestException(`A ${request.status} request cannot change to ${dto.status}`);
            }
            const now = new Date();
            const data = { status: dto.status };
            if (dto.status === client_1.BorrowStatus.APPROVED) {
                await this.assertCopyAvailable(tx, request.bookId, request.book.totalCopies);
                data.dueDate = dto.dueDate
                    ? new Date(dto.dueDate)
                    : new Date(now.getTime() + borrow_policy_1.LOAN_DAYS * fine_calculator_1.MS_PER_DAY);
            }
            if (dto.status === client_1.BorrowStatus.RETURNED) {
                const returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : now;
                if (returnedAt > now) {
                    throw new common_1.BadRequestException('returnedAt cannot be in the future');
                }
                if (!request.dueDate) {
                    throw new Error(`Borrow request ${id} is borrowed but has no due date`);
                }
                data.returnedAt = returnedAt;
                data.fineAmount = (0, fine_calculator_1.calculateFine)(request.dueDate, returnedAt, borrow_policy_1.FINE_PER_DAY);
            }
            return tx.borrowRequest.update({ where: { id }, data, include: requestInclude });
        });
    }
    async assertCopyAvailable(tx, bookId, totalCopies) {
        const held = await tx.borrowRequest.count({
            where: { bookId, status: { in: [client_1.BorrowStatus.APPROVED, client_1.BorrowStatus.BORROWED] } },
        });
        if (held >= totalCopies) {
            throw new common_1.ConflictException('No copies are available to approve this request');
        }
    }
};
exports.BorrowRequestsService = BorrowRequestsService;
exports.BorrowRequestsService = BorrowRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BorrowRequestsService);
//# sourceMappingURL=borrow-requests.service.js.map