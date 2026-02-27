export interface NotificationSender {
  send(to: string, message: string): void;
}
