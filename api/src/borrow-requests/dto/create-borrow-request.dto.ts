import { ArrayMaxSize, ArrayNotEmpty, ArrayUnique, IsInt, Min } from 'class-validator';

export class CreateBorrowRequestDto {
  // Taken from the client's reading list. One request is created per book.
  @ArrayNotEmpty()
  @ArrayMaxSize(10)
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  bookIds: number[];
}
