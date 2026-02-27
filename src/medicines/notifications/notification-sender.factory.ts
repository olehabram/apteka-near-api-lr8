import { BadRequestException, Injectable } from '@nestjs/common';
import type { NotificationChannel } from './notification-channel.type';
import { EmailNotificationSender } from './email-notification.sender';
import type { NotificationSender } from './notification-sender.interface';
import { SmsNotificationSender } from './sms-notification.sender';

@Injectable()
export class NotificationSenderFactory {
  constructor(
    private readonly emailSender: EmailNotificationSender,
    private readonly smsSender: SmsNotificationSender,
  ) {}

  create(channel: NotificationChannel): NotificationSender {
    switch (channel) {
      case 'email':
        return this.emailSender;
      case 'sms':
        return this.smsSender;
      default:
        throw new BadRequestException('Unsupported notification channel');
    }
  }
}
