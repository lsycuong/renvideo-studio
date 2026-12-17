// src/auth/mail.processor.ts
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { AccountService } from '../account/account.service';
import { Logger } from '@nestjs/common';

@Processor('mail-queue')
export class MailProcessor extends WorkerHost {
  private readonly logger = new Logger(MailProcessor.name);

  constructor(private readonly accountService: AccountService) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    switch (job.name) {
      case 'send-verification':
        return this.handleSendVerification(job);
      default:
        this.logger.warn(`Unknown job name: ${job.name}`);
    }
  }

  private async handleSendVerification(job: Job) {
    const { email, subject, html } = job.data;
    this.logger.log(`Start sending verification email to: ${email}`);

    try {
      await this.accountService.sendMail(email, subject, html);
      this.logger.log(`Email sent successfully to: ${email}`);
      return { sent: true };
    } catch (error) {
      this.logger.error(`Failed to send email to ${email}`, error.stack);
      throw error;
    }
  }
}
