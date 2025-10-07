import { ConfigService } from '@nestjs/config';
export interface UserCreatedEvent {
    userId: string;
    email: string;
    name: string;
}
export interface BookRentedEvent {
    bookId: string;
    userId: string;
    userEmail: string;
    userName: string;
    bookTitle: string;
    bookAuthor: string;
    rentedAt: Date;
}
export declare class MessagingService {
    private readonly configService;
    private readonly logger;
    private connection;
    private channel;
    constructor(configService: ConfigService);
    connect(): Promise<void>;
    publishUserCreated(event: UserCreatedEvent): Promise<void>;
    publishBookRented(event: BookRentedEvent): Promise<void>;
    disconnect(): Promise<void>;
}
