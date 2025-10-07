import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailService } from './email.service';
export declare class MessagingService implements OnModuleInit, OnModuleDestroy {
    private readonly configService;
    private readonly emailService;
    private readonly logger;
    private connection;
    private channel;
    constructor(configService: ConfigService, emailService: EmailService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private connect;
    private setupConsumers;
    private handleUserCreated;
    private handleBookRented;
    private disconnect;
}
