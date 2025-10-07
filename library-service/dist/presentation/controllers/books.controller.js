"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksController = void 0;
const common_1 = require("@nestjs/common");
const create_book_use_case_1 = require("../../application/use-cases/create-book.use-case");
const get_books_use_case_1 = require("../../application/use-cases/get-books.use-case");
const rent_book_use_case_1 = require("../../application/use-cases/rent-book.use-case");
const create_book_dto_1 = require("../../application/dtos/create-book.dto");
const rent_book_dto_1 = require("../../application/dtos/rent-book.dto");
const messaging_service_1 = require("../../infrastructure/messaging/messaging.service");
const user_repository_1 = require("../../domain/repositories/user.repository");
let BooksController = class BooksController {
    createBookUseCase;
    getBooksUseCase;
    rentBookUseCase;
    messagingService;
    userRepository;
    constructor(createBookUseCase, getBooksUseCase, rentBookUseCase, messagingService, userRepository) {
        this.createBookUseCase = createBookUseCase;
        this.getBooksUseCase = getBooksUseCase;
        this.rentBookUseCase = rentBookUseCase;
        this.messagingService = messagingService;
        this.userRepository = userRepository;
    }
    async create(createBookDto) {
        return this.createBookUseCase.execute(createBookDto);
    }
    async findAll() {
        return this.getBooksUseCase.execute();
    }
    async rentBook(rentBookDto) {
        const book = await this.rentBookUseCase.execute(rentBookDto);
        const user = await this.userRepository.findById(rentBookDto.userId);
        if (!user) {
            throw new Error('User not found');
        }
        if (!book.rentedAt) {
            throw new Error('Book rental date not set');
        }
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
};
exports.BooksController = BooksController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_book_dto_1.CreateBookDto]),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('rent'),
    __param(0, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [rent_book_dto_1.RentBookDto]),
    __metadata("design:returntype", Promise)
], BooksController.prototype, "rentBook", null);
exports.BooksController = BooksController = __decorate([
    (0, common_1.Controller)('books'),
    __metadata("design:paramtypes", [create_book_use_case_1.CreateBookUseCase,
        get_books_use_case_1.GetBooksUseCase,
        rent_book_use_case_1.RentBookUseCase,
        messaging_service_1.MessagingService,
        user_repository_1.UserRepository])
], BooksController);
//# sourceMappingURL=books.controller.js.map