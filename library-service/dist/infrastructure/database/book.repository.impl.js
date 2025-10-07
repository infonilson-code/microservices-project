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
exports.BookRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const book_entity_1 = require("../../domain/entities/book.entity");
let BookRepositoryImpl = class BookRepositoryImpl {
    bookRepository;
    constructor(bookRepository) {
        this.bookRepository = bookRepository;
    }
    async create(book) {
        const newBook = this.bookRepository.create(book);
        return this.bookRepository.save(newBook);
    }
    async findById(id) {
        return this.bookRepository.findOne({ where: { id } });
    }
    async findAll() {
        return this.bookRepository.find();
    }
    async findAvailable() {
        return this.bookRepository.find({ where: { available: true } });
    }
    async update(id, book) {
        await this.bookRepository.update(id, book);
        const updatedBook = await this.findById(id);
        if (!updatedBook) {
            throw new Error('Book not found after update');
        }
        return updatedBook;
    }
    async delete(id) {
        await this.bookRepository.delete(id);
    }
    async rentBook(bookId, userId) {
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
};
exports.BookRepositoryImpl = BookRepositoryImpl;
exports.BookRepositoryImpl = BookRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(book_entity_1.Book)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BookRepositoryImpl);
//# sourceMappingURL=book.repository.impl.js.map