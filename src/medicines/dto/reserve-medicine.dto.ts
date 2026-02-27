import type { NotificationChannel } from '../notifications/notification-channel.type';

export class ReserveMedicineDto {
  medicineId!: number;
  pharmacyId!: number;
  quantity?: number;
  userId!: string;
  contact!: string;
  channel?: NotificationChannel;
}
