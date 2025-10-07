import { Controller, Get, Post, Body, ValidationPipe } from '@nestjs/common';
import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { GetBooksUseCase } from '../../application/use-cases/get-books.use-case';
import { RentBookUseCase } from '../../application/use-cases/rent-book.use-case';
import { CreateBookDto } from '../../application/dtos/create-book.dto';
import { RentBookDto } from '../../application/dtos/rent-book.dto';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';
import { UserRepository } from '../../domain/repositories/user.repository';

@Controller('books')
export class BooksController {
  constructor(
    private readonly createBookUseCase: CreateBookUseCase,
    private readonly getBooksUseCase: GetBooksUseCase,
    private readonly rentBookUseCase: RentBookUseCase,
    private readonly messagingService: MessagingService,
    private readonly userRepository: UserRepository,
  ) {}

  @Post()
  async create(@Body(ValidationPipe) createBookDto: CreateBookDto) {
    return this.createBookUseCase.execute(createBookDto);
  }

  @Get()
  async findAll() {
    return this.getBooksUseCase.execute();
  }

  @Post('rent')
  async rentBook(@Body(ValidationPipe) rentBookDto: RentBookDto) {
    const book = await this.rentBookUseCase.execute(rentBookDto);
    const user = await this.userRepository.findById(rentBookDto.userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    if (!book.rentedAt) {
      throw new Error('Book rental date not set');
    }
    
    // Publicar evento de livro alugado
    await this.messagingService.publishBookRented({
      bookId: book.id,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      bookTitle: book.title,
      bookAuthor: book.author,
      rentedAt: book.rentedAt,
    });

    return book;
  }
}
