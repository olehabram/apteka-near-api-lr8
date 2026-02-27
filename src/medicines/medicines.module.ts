import { Module } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { ReservationFacade } from './facades/reservation.facade';
import { MedicinesController } from './medicines.controller';
import { MedicinesService } from './medicines.service';
import { NotificationService } from './notification.service';
import { EmailNotificationSender } from './notifications/email-notification.sender';
import { NotificationSenderFactory } from './notifications/notification-sender.factory';
import { SmsNotificationSender } from './notifications/sms-notification.sender';
import { OfferSearchService } from './offer-search.service';
import { InMemoryMedicineRepository } from './repositories/inmemory-medicine.repository';
import { MEDICINE_REPOSITORY } from './repositories/medicine.repository';
import { ReservationService } from './reservation.service';
import { OfferSortContext } from './strategies/offer-sort.context';
import { SortByDistanceStrategy } from './strategies/sort-by-distance.strategy';
import { SortByPriceStrategy } from './strategies/sort-by-price.strategy';
import { SortByRelevanceStrategy } from './strategies/sort-by-relevance.strategy';

@Module({
  controllers: [MedicinesController],
  providers: [
    MedicinesService,
    AvailabilityService,
    OfferSearchService,
    ReservationService,
    NotificationService,
    ReservationFacade,
    SortByPriceStrategy,
    SortByDistanceStrategy,
    SortByRelevanceStrategy,
    OfferSortContext,
    EmailNotificationSender,
    SmsNotificationSender,
    NotificationSenderFactory,
    {
      provide: MEDICINE_REPOSITORY,
      useClass: InMemoryMedicineRepository,
    },
  ],
})
export class MedicinesModule {}
