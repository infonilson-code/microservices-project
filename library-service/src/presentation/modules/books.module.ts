import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from '../../domain/entities/book.entity';
import { BookRepository } from '../../domain/repositories/book.repository';
import { BookRepositoryImpl } from '../../infrastructure/database/book.repository.impl';
import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { GetBooksUseCase } from '../../application/use-cases/get-books.use-case';
import { RentBookUseCase } from '../../application/use-cases/rent-book.use-case';
import { BooksController } from '../controllers/books.controller';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';
import { UsersModule } from './users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Book]),
    UsersModule,
  ],
  controllers: [BooksController],
  providers: [
    {
      provide: BookRepository,
      useClass: BookRepositoryImpl,
    },
    CreateBookUseCase,
    GetBooksUseCase,
    RentBookUseCase,
    MessagingService,
  ],
})
export class BooksModule {}
