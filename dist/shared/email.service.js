"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../libs/common/helpers/util");
let EmailService = class EmailService {
    constructor(emailClient) {
        this.emailClient = emailClient;
    }
    async sendAccountCreationEmail({ email, name, }) {
        const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Welcome to Within Africa</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            background: #f9f9f9;
            padding: 20px;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
          }
          .content {
            background: #fff;
            padding: 30px;
            border-radius: 6px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          }
          .cta-button {
            display: inline-block;
            background-color: #007bff;
            color: white;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 4px;
            margin-top: 20px;
          }
          .cta-button:hover {
            background-color: #0056b3;
          }
          .footer {
            text-align: center;
            color: #888;
            font-size: 13px;
            margin-top: 40px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Welcome to Within Africa!</h1>
        </div>
        <div class="content">
          <p>Hi there,</p>
          <p>We're excited to have you on board. With your Within Africa account, you can:</p>
          <ul>
            <li>Apply for e-Visas</li>
            <li>Book affordable flights</li>
            <li>Find hotel deals</li>
            <li>Get personalized travel tips and plans</li>
          </ul>
          <p>Start planning your African travel adventure today.</p>
          <div style="text-align: center;">
            <a class="cta-button" href="https://withinafrica.com">Explore Now</a>
          </div>
        </div>
        <div class="footer">
          <p>If you didn't create this account, please ignore this email or contact support.</p>
          <p>— The Within Africa Team</p>
        </div>
      </body>
    </html>
  `;
        const textContent = `
  Welcome to Within Africa! ${name}

  We're excited to have you on board. With your account, you can:

  - Apply for e-Visas
  - Book affordable flights
  - Find hotel deals
  - Get travel tips and explore Africa

  Visit https://withinafrica.com to start your journey!

  If you didn't create this account, please ignore this email or contact support.
  `;
        const mailOptions = {
            to: email,
            subject: 'Welcome to Within Africa',
            text: textContent,
            html: htmlContent,
        };
        console.log('Sending welcome email to:', email);
        try {
            return await this.emailClient.send(mailOptions);
        }
        catch (error) {
            console.error('Error sending welcome email:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async sendPasswordResetEmail({ otp, email }) {
        const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Password Reset OTP</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            background: #f9f9f9;
            padding: 20px;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
          }
          .content {
            background: #fff;
            padding: 30px;
            border-radius: 6px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          }
          .otp-box {
            background-color: #f1f3f5;
            border: 1px dashed #ccc;
            padding: 15px;
            margin: 20px 0;
            font-family: monospace;
            font-size: 24px;
            text-align: center;
            letter-spacing: 4px;
            font-weight: bold;
          }
          .footer {
            text-align: center;
            color: #888;
            font-size: 13px;
            margin-top: 40px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Password Reset OTP</h1>
        </div>
        <div class="content">
          <p>Hello,</p>
          <p>We received a request to reset your password for your Within Africa account.</p>
          <p>Please use the One-Time Password (OTP) below to proceed with your password reset:</p>
          <div class="otp-box">${otp}</div>
          <p>This OTP is valid for a limited time and should not be shared with anyone.</p>
          <p>If you didn't request a password reset, you can safely ignore this email.</p>
        </div>
        <div class="footer">
          <p>— The Within Africa Team</p>
        </div>
      </body>
    </html>
  `;
        const textContent = `
    Password Reset OTP

    Hello,

    We received a request to reset your password for your Within Africa account.

    Your OTP:
    ${otp}

    This OTP is valid for a limited time and should not be shared with anyone.

    If you didn't request this, you can safely ignore this email.

    — The Within Africa Team
  `;
        const mailOptions = {
            to: email,
            subject: 'Password Reset OTP - Within Africa',
            text: textContent,
            html: htmlContent,
        };
        console.log('Sending password reset OTP to:', email);
        try {
            return await this.emailClient.send(mailOptions);
        }
        catch (error) {
            console.error('Error sending password reset OTP email:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async sendToolKitEMail({ to, subject, text, attachments, }) {
        const mailOptions = {
            to,
            subject,
            text,
            attachments: attachments.map((attachment) => ({
                filename: attachment.filename,
                content: attachment.content,
                contentType: attachment.contentType,
            })),
        };
        console.log('Sending toolkit email to:', to);
        try {
            return await this.emailClient.send(mailOptions);
        }
        catch (error) {
            console.error('Error sending toolkit email:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('EMAIL_CLIENT')),
    __metadata("design:paramtypes", [Object])
], EmailService);
//# sourceMappingURL=email.service.js.map