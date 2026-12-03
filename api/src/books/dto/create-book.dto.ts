import { Type } from 'class-transformer';
import {
  IsInt,
  IsISBN,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  author: string;

  @IsString()
  @IsISBN(13)
  isbn: string;

  @Type(() => Number)
  @IsInt()
  @Min(1000)
  @Max(new Date().getFullYear() + 1)
  publishedYear: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(10_000)
  totalCopies: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  genreId: number;
}
