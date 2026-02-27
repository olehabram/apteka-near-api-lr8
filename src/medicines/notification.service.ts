import { Injectable } from '@nestjs/common';
import type { NotificationChannel } from './notifications/notification-channel.type';
import { NotificationSenderFactory } from './notifications/notification-sender.factory';

@Injectable()
export class NotificationService {
  constructor(
    private readonly notificationSenderFactory: NotificationSenderFactory,
  ) {}

  sendReservationConfirmation(input: {
    channel: NotificationChannel;
    contact: string;
    medicineName: string;
    pharmacyName: string;
    reservationId: string;
  }): { channel: NotificationChannel; sentTo: string } {
    const sender = this.notificationSenderFactory.create(input.channel);
    const message = `Reservation ${input.reservationId} confirmed: ${input.medicineName} at ${input.pharmacyName}.`;

    sender.send(input.contact, message);

    return {
      channel: input.channel,
      sentTo: input.contact,
    };
  }
}
