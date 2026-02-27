import { Injectable, Logger } from '@nestjs/common';
import type { NotificationSender } from './notification-sender.interface';

@Injectable()
export class EmailNotificationSender implements NotificationSender {
  private readonly logger = new Logger(EmailNotificationSender.name);

  send(to: string, message: string): void {
    this.logger.log(`[EMAIL] to=${to}; message=${message}`);
  }
}
