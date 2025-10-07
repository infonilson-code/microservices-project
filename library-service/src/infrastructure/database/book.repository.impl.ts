import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../../domain/entities/book.entity';
import { BookRepository } from '../../domain/repositories/book.repository';

@Injectable()
export class BookRepositoryImpl implements BookRepository {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ) {}

  async create(book: Partial<Book>): Promise<Book> {
    const newBook = this.bookRepository.create(book);
    return this.bookRepository.save(newBook);
  }

  async findById(id: string): Promise<Book | null> {
    return this.bookRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<Book[]> {
    return this.bookRepository.find();
  }

  async findAvailable(): Promise<Book[]> {
    return this.bookRepository.find({ where: { available: true } });
  }

  async update(id: string, book: Partial<Book>): Promise<Book> {
    await this.bookRepository.update(id, book);
    const updatedBook = await this.findById(id);
    if (!updatedBook) {
      throw new Error('Book not found after update');
    }
    return updatedBook;
  }

  async delete(id: string): Promise<void> {
    await this.bookRepository.delete(id);
  }

  async rentBook(bookId: string, userId: string): Promise<Book> {
    await this.bookRepository.update(bookId, {
      available: false,
      rentedBy: userId,
      rentedAt: new Date(),
    });
    const rentedBook = await this.findById(bookId);
    if (!rentedBook) {
      throw new Error('Book not found after rent');
    }
    return rentedBook;
  }
}
