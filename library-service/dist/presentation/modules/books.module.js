"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const book_entity_1 = require("../../domain/entities/book.entity");
const book_repository_1 = require("../../domain/repositories/book.repository");
const book_repository_impl_1 = require("../../infrastructure/database/book.repository.impl");
const create_book_use_case_1 = require("../../application/use-cases/create-book.use-case");
const get_books_use_case_1 = require("../../application/use-cases/get-books.use-case");
const rent_book_use_case_1 = require("../../application/use-cases/rent-book.use-case");
const books_controller_1 = require("../controllers/books.controller");
const messaging_service_1 = require("../../infrastructure/messaging/messaging.service");
const users_module_1 = require("./users.module");
let BooksModule = class BooksModule {
};
exports.BooksModule = BooksModule;
exports.BooksModule = BooksModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([book_entity_1.Book]),
            users_module_1.UsersModule,
        ],
        controllers: [books_controller_1.BooksController],
        providers: [
            {
                provide: book_repository_1.BookRepository,
                useClass: book_repository_impl_1.BookRepositoryImpl,
            },
            create_book_use_case_1.CreateBookUseCase,
            get_books_use_case_1.GetBooksUseCase,
            rent_book_use_case_1.RentBookUseCase,
            messaging_service_1.MessagingService,
        ],
    })
], BooksModule);
//# sourceMappingURL=books.module.js.map