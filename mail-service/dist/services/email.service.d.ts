import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private readonly configService;
    private readonly logger;
    private transporter;
    constructor(configService: ConfigService);
    private createTransporter;
    sendWelcomeEmail(to: string, name: string): Promise<void>;
    sendBookRentalConfirmation(to: string, userName: string, bookTitle: string, bookAuthor: string, rentedAt: Date): Promise<void>;
}
