import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { GetBooksUseCase } from '../../application/use-cases/get-books.use-case';
import { RentBookUseCase } from '../../application/use-cases/rent-book.use-case';
import { CreateBookDto } from '../../application/dtos/create-book.dto';
import { RentBookDto } from '../../application/dtos/rent-book.dto';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';
import { UserRepository } from '../../domain/repositories/user.repository';
export declare class BooksController {
    private readonly createBookUseCase;
    private readonly getBooksUseCase;
    private readonly rentBookUseCase;
    private readonly messagingService;
    private readonly userRepository;
    constructor(createBookUseCase: CreateBookUseCase, getBooksUseCase: GetBooksUseCase, rentBookUseCase: RentBookUseCase, messagingService: MessagingService, userRepository: UserRepository);
    create(createBookDto: CreateBookDto): Promise<import("../../domain/entities/book.entity").Book>;
    findAll(): Promise<import("../../domain/entities/book.entity").Book[]>;
    rentBook(rentBookDto: RentBookDto): Promise<import("../../domain/entities/book.entity").Book>;
}
