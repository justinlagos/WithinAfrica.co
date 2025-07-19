import { EmailClient } from 'src/libs/email/emailClient';
export declare class EmailService {
    private readonly emailClient;
    constructor(emailClient: EmailClient);
    sendAccountCreationEmail({ email, name, }: {
        email: string;
        name: string;
    }): Promise<any>;
    sendPasswordResetEmail({ otp, email }: {
        otp: string;
        email: string;
    }): Promise<any>;
    sendToolKitEMail({ to, subject, text, attachments, }: {
        to: string;
        subject: string;
        text: string;
        attachments: {
            filename: string;
            content: Buffer;
            contentType: string;
        }[];
    }): Promise<any>;
}
