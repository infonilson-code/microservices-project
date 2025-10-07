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
var EmailService_1;
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = __importStar(require("nodemailer"));
const pug = __importStar(require("pug"));
const path = __importStar(require("path"));
let EmailService = EmailService_1 = class EmailService {
    configService;
    logger = new common_1.Logger(EmailService_1.name);
    transporter;
    constructor(configService) {
        this.configService = configService;
        this.createTransporter();
    }
    createTransporter() {
        const smtpHost = this.configService.get('SMTP_HOST', 'smtp-relay.brevo.com');
        const smtpPort = this.configService.get('SMTP_PORT', 587);
        const smtpUser = this.configService.get('SMTP_USER');
        const smtpPass = this.configService.get('SMTP_PASS');
        if (!smtpUser || !smtpPass) {
            this.logger.warn('SMTP credentials not configured. Email sending will be simulated.');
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
    async sendWelcomeEmail(to, name) {
        try {
            const templatePath = path.join(__dirname, '../templates/welcome.pug');
            const html = pug.renderFile(templatePath, { name });
            const mailOptions = {
                from: this.configService.get('FROM_EMAIL', 'noreply@library.com'),
                to,
                subject: 'Bem-vindo à Biblioteca!',
                html,
            };
            const result = await this.transporter.sendMail(mailOptions);
            this.logger.log(`Welcome email sent to ${to}. Message ID: ${result.messageId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send welcome email to ${to}`, error);
            throw error;
        }
    }
    async sendBookRentalConfirmation(to, userName, bookTitle, bookAuthor, rentedAt) {
        try {
            const templatePath = path.join(__dirname, '../templates/book-rental.pug');
            const html = pug.renderFile(templatePath, {
                userName,
                bookTitle,
                bookAuthor,
                rentedAt: rentedAt.toLocaleDateString('pt-BR'),
            });
            const mailOptions = {
                from: this.configService.get('FROM_EMAIL', 'noreply@library.com'),
                to,
                subject: 'Confirmação de Aluguel de Livro',
                html,
            };
            const result = await this.transporter.sendMail(mailOptions);
            this.logger.log(`Book rental confirmation sent to ${to}. Message ID: ${result.messageId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send book rental confirmation to ${to}`, error);
            throw error;
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], EmailService);
//# sourceMappingURL=email.service.js.map