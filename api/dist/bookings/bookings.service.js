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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const transactions_1 = require("../prisma/transactions");
const MAX_BOOKING_MS = 8 * 60 * 60 * 1000;
let BookingsService = class BookingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(userId, dto) {
        const startsAt = new Date(dto.startsAt);
        const endsAt = new Date(dto.endsAt);
        if (startsAt <= new Date()) {
            throw new common_1.BadRequestException('A booking must start in the future');
        }
        if (endsAt <= startsAt) {
            throw new common_1.BadRequestException('endsAt must be after startsAt');
        }
        if (endsAt.getTime() - startsAt.getTime() > MAX_BOOKING_MS) {
            throw new common_1.BadRequestException('A booking can last at most 8 hours');
        }
        return (0, transactions_1.runSerializable)(this.prisma, async (tx) => {
            const space = await tx.space.findUnique({ where: { id: dto.spaceId }, select: { id: true } });
            if (!space)
                throw new common_1.NotFoundException(`Space ${dto.spaceId} not found`);
            const conflict = await tx.booking.findFirst({
                where: {
                    spaceId: dto.spaceId,
                    status: client_1.BookingStatus.CONFIRMED,
                    startsAt: { lt: endsAt },
                    endsAt: { gt: startsAt },
                },
                select: { id: true },
            });
            if (conflict) {
                throw new common_1.ConflictException('That space is already booked for part of this time');
            }
            return tx.booking.create({
                data: { spaceId: dto.spaceId, userId, startsAt, endsAt },
                include: { space: true },
            });
        });
    }
    findAll() {
        return this.prisma.booking.findMany({
            include: {
                space: true,
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { startsAt: 'desc' },
        });
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map