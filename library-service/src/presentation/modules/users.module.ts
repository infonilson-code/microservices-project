import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { UserRepositoryImpl } from '../../infrastructure/database/user.repository.impl';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { GetUsersUseCase } from '../../application/use-cases/get-users.use-case';
import { GetUserByIdUseCase } from '../../application/use-cases/get-user-by-id.use-case';
import { UsersController } from '../controllers/users.controller';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [
    {
      provide: UserRepository,
      useClass: UserRepositoryImpl,
    },
    CreateUserUseCase,
    GetUsersUseCase,
    GetUserByIdUseCase,
    MessagingService,
  ],
  exports: [UserRepository],
})
export class UsersModule {}
