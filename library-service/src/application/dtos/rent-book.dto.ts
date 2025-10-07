import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class RentBookDto {
  @IsUUID()
  @IsNotEmpty()
  bookId: string;

  @IsUUID()
  @IsNotEmpty()
  userId: string;
}
