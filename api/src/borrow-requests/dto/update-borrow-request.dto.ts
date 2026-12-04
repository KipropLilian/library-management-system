import { BorrowStatus } from '@prisma/client';
import { IsDateString, IsEnum, IsOptional } from 'class-validator';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  // Only used when approving. Defaults to LOAN_DAYS from today.
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  // Only used when marking as returned. Defaults to now. Cannot be in the future.
  @IsOptional()
  @IsDateString()
  returnedAt?: string;
}
