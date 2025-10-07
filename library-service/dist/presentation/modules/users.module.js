"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../../domain/entities/user.entity");
const user_repository_1 = require("../../domain/repositories/user.repository");
const user_repository_impl_1 = require("../../infrastructure/database/user.repository.impl");
const create_user_use_case_1 = require("../../application/use-cases/create-user.use-case");
const get_users_use_case_1 = require("../../application/use-cases/get-users.use-case");
const get_user_by_id_use_case_1 = require("../../application/use-cases/get-user-by-id.use-case");
const users_controller_1 = require("../controllers/users.controller");
const messaging_service_1 = require("../../infrastructure/messaging/messaging.service");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([user_entity_1.User])],
        controllers: [users_controller_1.UsersController],
        providers: [
            {
                provide: user_repository_1.UserRepository,
                useClass: user_repository_impl_1.UserRepositoryImpl,
            },
            create_user_use_case_1.CreateUserUseCase,
            get_users_use_case_1.GetUsersUseCase,
            get_user_by_id_use_case_1.GetUserByIdUseCase,
            messaging_service_1.MessagingService,
        ],
        exports: [user_repository_1.UserRepository],
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map