import { Repository } from 'typeorm';
import { Book } from '../../domain/entities/book.entity';
import { BookRepository } from '../../domain/repositories/book.repository';
export declare class BookRepositoryImpl implements BookRepository {
    private readonly bookRepository;
    constructor(bookRepository: Repository<Book>);
    create(book: Partial<Book>): Promise<Book>;
    findById(id: string): Promise<Book | null>;
    findAll(): Promise<Book[]>;
    findAvailable(): Promise<Book[]>;
    update(id: string, book: Partial<Book>): Promise<Book>;
    delete(id: string): Promise<void>;
    rentBook(bookId: string, userId: string): Promise<Book>;
}
