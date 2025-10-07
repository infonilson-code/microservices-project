import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as amqp from 'amqplib';
import { EmailService } from './email.service';
import { UserCreatedEvent, BookRentedEvent } from '../interfaces/events.interface';

@Injectable()
export class MessagingService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MessagingService.name);
  private connection: any;
  private channel: any;

  constructor(
    private readonly configService: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async onModuleInit() {
    await this.connect();
    await this.setupConsumers();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  private async connect(): Promise<void> {
    try {
      const rabbitmqUrl = this.configService.get<string>('RABBITMQ_URL', 'amqp://localhost:5672');
      this.connection = await amqp.connect(rabbitmqUrl);
      this.channel = await this.connection.createChannel();
      
      this.logger.log('Connected to RabbitMQ');
    } catch (error) {
      this.logger.error('Failed to connect to RabbitMQ', error);
      throw error;
    }
  }

  private async setupConsumers(): Promise<void> {
    try {
      // Declarar exchanges
      await this.channel.assertExchange('user.events', 'topic', { durable: true });
      await this.channel.assertExchange('book.events', 'topic', { durable: true });

      // Configurar fila para eventos de usuário criado
      const userQueue = await this.channel.assertQueue('mail.user.created', { durable: true });
      await this.channel.bindQueue(userQueue.queue, 'user.events', 'user.created');
      
      await this.channel.consume(userQueue.queue, async (message) => {
        if (message) {
          try {
            const event: UserCreatedEvent = JSON.parse(message.content.toString());
            await this.handleUserCreated(event);
            this.channel.ack(message);
          } catch (error) {
            this.logger.error('Error processing user.created event', error);
            this.channel.nack(message, false, false);
          }
        }
      });

      // Configurar fila para eventos de livro alugado
      const bookQueue = await this.channel.assertQueue('mail.book.rented', { durable: true });
      await this.channel.bindQueue(bookQueue.queue, 'book.events', 'book.rented');
      
      await this.channel.consume(bookQueue.queue, async (message) => {
        if (message) {
          try {
            const event: BookRentedEvent = JSON.parse(message.content.toString());
            await this.handleBookRented(event);
            this.channel.ack(message);
          } catch (error) {
            this.logger.error('Error processing book.rented event', error);
            this.channel.nack(message, false, false);
          }
        }
      });

      this.logger.log('Message consumers setup completed');
    } catch (error) {
      this.logger.error('Failed to setup consumers', error);
      throw error;
    }
  }

  private async handleUserCreated(event: UserCreatedEvent): Promise<void> {
    this.logger.log(`Processing user.created event for user ${event.userId}`);
    
    try {
      await this.emailService.sendWelcomeEmail(event.email, event.name);
      this.logger.log(`Welcome email sent for user ${event.userId}`);
    } catch (error) {
      this.logger.error(`Failed to send welcome email for user ${event.userId}`, error);
      throw error;
    }
  }

  private async handleBookRented(event: BookRentedEvent): Promise<void> {
    this.logger.log(`Processing book.rented event for book ${event.bookId}`);
    
    try {
      await this.emailService.sendBookRentalConfirmation(
        event.userEmail,
        event.userName,
        event.bookTitle,
        event.bookAuthor,
        new Date(event.rentedAt),
      );
      this.logger.log(`Book rental confirmation sent for book ${event.bookId}`);
    } catch (error) {
      this.logger.error(`Failed to send book rental confirmation for book ${event.bookId}`, error);
      throw error;
    }
  }

  private async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
      this.logger.log('Disconnected from RabbitMQ');
    } catch (error) {
      this.logger.error('Error disconnecting from RabbitMQ', error);
    }
  }
}
