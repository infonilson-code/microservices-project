import { Book } from '../entities/book.entity';
export declare abstract class BookRepository {
    abstract create(book: Partial<Book>): Promise<Book>;
    abstract findById(id: string): Promise<Book | null>;
    abstract findAll(): Promise<Book[]>;
    abstract findAvailable(): Promise<Book[]>;
    abstract update(id: string, book: Partial<Book>): Promise<Book>;
    abstract delete(id: string): Promise<void>;
    abstract rentBook(bookId: string, userId: string): Promise<Book>;
}
