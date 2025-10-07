"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MessagingService_1;
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagingService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const amqp = __importStar(require("amqplib"));
const email_service_1 = require("./email.service");
let MessagingService = MessagingService_1 = class MessagingService {
    configService;
    emailService;
    logger = new common_1.Logger(MessagingService_1.name);
    connection;
    channel;
    constructor(configService, emailService) {
        this.configService = configService;
        this.emailService = emailService;
    }
    async onModuleInit() {
        await this.connect();
        await this.setupConsumers();
    }
    async onModuleDestroy() {
        await this.disconnect();
    }
    async connect() {
        try {
            const rabbitmqUrl = this.configService.get('RABBITMQ_URL', 'amqp://localhost:5672');
            this.connection = await amqp.connect(rabbitmqUrl);
            this.channel = await this.connection.createChannel();
            this.logger.log('Connected to RabbitMQ');
        }
        catch (error) {
            this.logger.error('Failed to connect to RabbitMQ', error);
            throw error;
        }
    }
    async setupConsumers() {
        try {
            await this.channel.assertExchange('user.events', 'topic', { durable: true });
            await this.channel.assertExchange('book.events', 'topic', { durable: true });
            const userQueue = await this.channel.assertQueue('mail.user.created', { durable: true });
            await this.channel.bindQueue(userQueue.queue, 'user.events', 'user.created');
            await this.channel.consume(userQueue.queue, async (message) => {
                if (message) {
                    try {
                        const event = JSON.parse(message.content.toString());
                        await this.handleUserCreated(event);
                        this.channel.ack(message);
                    }
                    catch (error) {
                        this.logger.error('Error processing user.created event', error);
                        this.channel.nack(message, false, false);
                    }
                }
            });
            const bookQueue = await this.channel.assertQueue('mail.book.rented', { durable: true });
            await this.channel.bindQueue(bookQueue.queue, 'book.events', 'book.rented');
            await this.channel.consume(bookQueue.queue, async (message) => {
                if (message) {
                    try {
                        const event = JSON.parse(message.content.toString());
                        await this.handleBookRented(event);
                        this.channel.ack(message);
                    }
                    catch (error) {
                        this.logger.error('Error processing book.rented event', error);
                        this.channel.nack(message, false, false);
                    }
                }
            });
            this.logger.log('Message consumers setup completed');
        }
        catch (error) {
            this.logger.error('Failed to setup consumers', error);
            throw error;
        }
    }
    async handleUserCreated(event) {
        this.logger.log(`Processing user.created event for user ${event.userId}`);
        try {
            await this.emailService.sendWelcomeEmail(event.email, event.name);
            this.logger.log(`Welcome email sent for user ${event.userId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send welcome email for user ${event.userId}`, error);
            throw error;
        }
    }
    async handleBookRented(event) {
        this.logger.log(`Processing book.rented event for book ${event.bookId}`);
        try {
            await this.emailService.sendBookRentalConfirmation(event.userEmail, event.userName, event.bookTitle, event.bookAuthor, new Date(event.rentedAt));
            this.logger.log(`Book rental confirmation sent for book ${event.bookId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send book rental confirmation for book ${event.bookId}`, error);
            throw error;
        }
    }
    async disconnect() {
        try {
            if (this.channel) {
                await this.channel.close();
            }
            if (this.connection) {
                await this.connection.close();
            }
            this.logger.log('Disconnected from RabbitMQ');
        }
        catch (error) {
            this.logger.error('Error disconnecting from RabbitMQ', error);
        }
    }
};
exports.MessagingService = MessagingService;
exports.MessagingService = MessagingService = MessagingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, email_service_1.EmailService])
], MessagingService);
//# sourceMappingURL=messaging.service.js.map