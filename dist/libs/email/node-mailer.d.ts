import { EmailClient } from './emailClient';
import { ConfigService } from '@nestjs/config';
import Mail from 'nodemailer/lib/mailer';
export declare class NodeMailer implements EmailClient {
    private readonly configService;
    private readonly transporter;
    private logger;
    constructor(configService: ConfigService);
    send(data: Mail.Options): Promise<any>;
}
