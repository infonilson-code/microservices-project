import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import * as pug from 'pug';
import * as path from 'path';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.createTransporter();
  }

  private createTransporter() {
    // Configuração para Brevo (SendinBlue)
    const smtpHost = this.configService.get<string>('SMTP_HOST', 'smtp-relay.brevo.com');
    const smtpPort = this.configService.get<number>('SMTP_PORT', 587);
    const smtpUser = this.configService.get<string>('SMTP_USER');
    const smtpPass = this.configService.get<string>('SMTP_PASS');

    if (!smtpUser || !smtpPass) {
      this.logger.warn('SMTP credentials not configured. Email sending will be simulated.');
      // Criar um transporter de teste para desenvolvimento
      this.transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
          user: 'ethereal.user@ethereal.email',
          pass: 'ethereal.pass'
        }
      });
      return;
    }

    this.transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: false,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    try {
      const templatePath = path.join(__dirname, '../templates/welcome.pug');
      const html = pug.renderFile(templatePath, { name });

      const mailOptions = {
        from: this.configService.get<string>('FROM_EMAIL', 'noreply@library.com'),
        to,
        subject: 'Bem-vindo à Biblioteca!',
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.log(`Welcome email sent to ${to}. Message ID: ${result.messageId}`);
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${to}`, error);
      throw error;
    }
  }

  async sendBookRentalConfirmation(
    to: string,
    userName: string,
    bookTitle: string,
    bookAuthor: string,
    rentedAt: Date,
  ): Promise<void> {
    try {
      const templatePath = path.join(__dirname, '../templates/book-rental.pug');
      const html = pug.renderFile(templatePath, {
        userName,
        bookTitle,
        bookAuthor,
        rentedAt: rentedAt.toLocaleDateString('pt-BR'),
      });

      const mailOptions = {
        from: this.configService.get<string>('FROM_EMAIL', 'noreply@library.com'),
        to,
        subject: 'Confirmação de Aluguel de Livro',
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.log(`Book rental confirmation sent to ${to}. Message ID: ${result.messageId}`);
    } catch (error) {
      this.logger.error(`Failed to send book rental confirmation to ${to}`, error);
      throw error;
    }
  }
}
