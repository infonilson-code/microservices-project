import { Controller, Get, Post, Body, Param, ValidationPipe } from '@nestjs/common';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { GetUsersUseCase } from '../../application/use-cases/get-users.use-case';
import { GetUserByIdUseCase } from '../../application/use-cases/get-user-by-id.use-case';
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { MessagingService } from '../../infrastructure/messaging/messaging.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUsersUseCase: GetUsersUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly messagingService: MessagingService,
  ) {}

  @Post()
  async create(@Body(ValidationPipe) createUserDto: CreateUserDto) {
    const user = await this.createUserUseCase.execute(createUserDto);
    
    // Publicar evento de usuário criado
    await this.messagingService.publishUserCreated({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    return user;
  }

  @Get()
  async findAll() {
    return this.getUsersUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.getUserByIdUseCase.execute(id);
  }
}
