import { BookRepository } from '../../domain/repositories/book.repository';
import { Book } from '../../domain/entities/book.entity';
export declare class GetBooksUseCase {
    private readonly bookRepository;
    constructor(bookRepository: BookRepository);
    execute(): Promise<Book[]>;
}
