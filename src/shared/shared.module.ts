import { Module } from '@nestjs/common';
import { NodeMailer } from 'src/libs/email/node-mailer';
import { EmailService } from './email.service';
import { UserRepository } from 'src/modules/auth/repository/user.repository';
import { EnumsController } from './enums/enum.controller';
import { EnumsService } from './enums/emum.service';

const infrastructure = [
  {
    provide: 'EMAIL_CLIENT',
    useClass: NodeMailer,
  },
];

@Module({
  controllers: [EnumsController],
  providers: [...infrastructure, EmailService, UserRepository, EnumsService],
  exports: [...infrastructure, EmailService, UserRepository],
})
export class SharedModule {}
