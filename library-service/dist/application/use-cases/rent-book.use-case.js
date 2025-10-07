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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentBookUseCase = void 0;
const common_1 = require("@nestjs/common");
const book_repository_1 = require("../../domain/repositories/book.repository");
const user_repository_1 = require("../../domain/repositories/user.repository");
let RentBookUseCase = class RentBookUseCase {
    bookRepository;
    userRepository;
    constructor(bookRepository, userRepository) {
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }
    async execute(rentBookDto) {
        const { bookId, userId } = rentBookDto;
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        const book = await this.bookRepository.findById(bookId);
        if (!book) {
            throw new common_1.NotFoundException('Book not found');
        }
        if (!book.available) {
            throw new common_1.BadRequestException('Book is not available for rent');
        }
        return this.bookRepository.rentBook(bookId, userId);
    }
};
exports.RentBookUseCase = RentBookUseCase;
exports.RentBookUseCase = RentBookUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [book_repository_1.BookRepository,
        user_repository_1.UserRepository])
], RentBookUseCase);
//# sourceMappingURL=rent-book.use-case.js.map