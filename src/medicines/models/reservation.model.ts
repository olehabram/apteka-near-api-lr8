import type { NotificationChannel } from '../notifications/notification-channel.type';

export interface Reservation {
  id: string;
  medicineId: number;
  pharmacyId: number;
  quantity: number;
  userId: string;
  contact: string;
  createdAt: string;
}

export interface ReservationResult {
  reservationId: string;
  status: 'CONFIRMED';
  medicine: string;
  pharmacy: string;
  quantity: number;
  notification: {
    channel: NotificationChannel;
    sentTo: string;
  };
}
