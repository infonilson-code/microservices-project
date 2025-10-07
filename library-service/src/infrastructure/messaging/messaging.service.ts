import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as amqp from 'amqplib';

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

@Injectable()
export class MessagingService {
  private readonly logger = new Logger(MessagingService.name);
  private connection: any;
  private channel: any;

  constructor(private readonly configService: ConfigService) {}

  async connect(): Promise<void> {
    try {
      const rabbitmqUrl = this.configService.get<string>('RABBITMQ_URL', 'amqp://localhost:5672');
      this.connection = await amqp.connect(rabbitmqUrl);
      this.channel = await this.connection.createChannel();
      
      // Declarar exchanges
      await this.channel.assertExchange('user.events', 'topic', { durable: true });
      await this.channel.assertExchange('book.events', 'topic', { durable: true });
      
      this.logger.log('Connected to RabbitMQ');
    } catch (error) {
      this.logger.error('Failed to connect to RabbitMQ', error);
      throw error;
    }
  }

  async publishUserCreated(event: UserCreatedEvent): Promise<void> {
    try {
      if (!this.channel) {
        await this.connect();
      }

      const message = Buffer.from(JSON.stringify(event));
      await this.channel.publish('user.events', 'user.created', message, {
        persistent: true,
      });

      this.logger.log(`Published user.created event for user ${event.userId}`);
    } catch (error) {
      this.logger.error('Failed to publish user.created event', error);
      throw error;
    }
  }

  async publishBookRented(event: BookRentedEvent): Promise<void> {
    try {
      if (!this.channel) {
        await this.connect();
      }

      const message = Buffer.from(JSON.stringify(event));
      await this.channel.publish('book.events', 'book.rented', message, {
        persistent: true,
      });

      this.logger.log(`Published book.rented event for book ${event.bookId}`);
    } catch (error) {
      this.logger.error('Failed to publish book.rented event', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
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
