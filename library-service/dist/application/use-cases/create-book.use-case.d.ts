import { BookRepository } from '../../domain/repositories/book.repository';
import { Book } from '../../domain/entities/book.entity';
import { CreateBookDto } from '../dtos/create-book.dto';
export declare class CreateBookUseCase {
    private readonly bookRepository;
    constructor(bookRepository: BookRepository);
    execute(createBookDto: CreateBookDto): Promise<Book>;
}
