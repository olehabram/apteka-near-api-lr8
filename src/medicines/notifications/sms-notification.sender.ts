import { Injectable, Logger } from '@nestjs/common';
import type { NotificationSender } from './notification-sender.interface';

@Injectable()
export class SmsNotificationSender implements NotificationSender {
  private readonly logger = new Logger(SmsNotificationSender.name);

  send(to: string, message: string): void {
    this.logger.log(`[SMS] to=${to}; message=${message}`);
  }
}
