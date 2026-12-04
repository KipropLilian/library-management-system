import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { runSerializable } from '../prisma/transactions';
import { CreateBookingDto } from './dto/create-booking.dto';

const MAX_BOOKING_MS = 8 * 60 * 60 * 1000;

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: number, dto: CreateBookingDto) {
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);

    if (startsAt <= new Date()) {
      throw new BadRequestException('A booking must start in the future');
    }
    if (endsAt <= startsAt) {
      throw new BadRequestException('endsAt must be after startsAt');
    }
    if (endsAt.getTime() - startsAt.getTime() > MAX_BOOKING_MS) {
      throw new BadRequestException('A booking can last at most 8 hours');
    }

    return runSerializable(this.prisma, async (tx) => {
      const space = await tx.space.findUnique({ where: { id: dto.spaceId }, select: { id: true } });
      if (!space) throw new NotFoundException(`Space ${dto.spaceId} not found`);

      // Two bookings overlap when each starts before the other ends.
      const conflict = await tx.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          status: BookingStatus.CONFIRMED,
          startsAt: { lt: endsAt },
          endsAt: { gt: startsAt },
        },
        select: { id: true },
      });
      if (conflict) {
        throw new ConflictException('That space is already booked for part of this time');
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
}
