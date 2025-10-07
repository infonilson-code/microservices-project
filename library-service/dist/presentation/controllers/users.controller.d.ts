import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { GetUsersUseCase } from '../../application/use-cases/get-users.use-case';
import { GetUserByIdUseCase } from '../../application/use-cases/get-user-by-id.use-case';
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';
export declare class UsersController {
    private readonly createUserUseCase;
    private readonly getUsersUseCase;
    private readonly getUserByIdUseCase;
    private readonly messagingService;
    constructor(createUserUseCase: CreateUserUseCase, getUsersUseCase: GetUsersUseCase, getUserByIdUseCase: GetUserByIdUseCase, messagingService: MessagingService);
    create(createUserDto: CreateUserDto): Promise<import("../../domain/entities/user.entity").User>;
    findAll(): Promise<import("../../domain/entities/user.entity").User[]>;
    findOne(id: string): Promise<import("../../domain/entities/user.entity").User>;
}
