import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { BookRepository } from '../../domain/repositories/book.repository';
import { UserRepository } from '../../domain/repositories/user.repository';
import { Book } from '../../domain/entities/book.entity';
import { RentBookDto } from '../dtos/rent-book.dto';

@Injectable()
export class RentBookUseCase {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async execute(rentBookDto: RentBookDto): Promise<Book> {
    const { bookId, userId } = rentBookDto;

    // Verificar se o usuário existe
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Verificar se o livro existe
    const book = await this.bookRepository.findById(bookId);
    if (!book) {
      throw new NotFoundException('Book not found');
    }

    // Verificar se o livro está disponível
    if (!book.available) {
      throw new BadRequestException('Book is not available for rent');
    }

    // Alugar o livro
    return this.bookRepository.rentBook(bookId, userId);
  }
}
