import { BookRepository } from '../../domain/repositories/book.repository';
import { UserRepository } from '../../domain/repositories/user.repository';
import { Book } from '../../domain/entities/book.entity';
import { RentBookDto } from '../dtos/rent-book.dto';
export declare class RentBookUseCase {
    private readonly bookRepository;
    private readonly userRepository;
    constructor(bookRepository: BookRepository, userRepository: UserRepository);
    execute(rentBookDto: RentBookDto): Promise<Book>;
}
