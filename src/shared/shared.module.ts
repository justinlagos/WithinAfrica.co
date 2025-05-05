import { Module } from '@nestjs/common';
import { NodeMailer } from 'src/libs/email/node-mailer';
import { EmailService } from './email.service';
import { UserRepository } from 'src/modules/auth/repository/user.repository';

const infrastructure = [
  {
    provide: 'EMAIL_CLIENT',
    useClass: NodeMailer,
  },
];

@Module({
  controllers: [],
  providers: [...infrastructure, EmailService, UserRepository],
  exports: [...infrastructure, EmailService, UserRepository],
})
export class SharedModule {}
