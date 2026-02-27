import { Injectable, NotFoundException } from '@nestjs/common';
import type { ReserveMedicineDto } from '../dto/reserve-medicine.dto';
import { AvailabilityService } from '../availability.service';
import { MedicinesService } from '../medicines.service';
import type { ReservationResult } from '../models/reservation.model';
import { NotificationService } from '../notification.service';
import { ReservationService } from '../reservation.service';

@Injectable()
export class ReservationFacade {
  constructor(
    private readonly medicinesService: MedicinesService,
    private readonly availabilityService: AvailabilityService,
    private readonly reservationService: ReservationService,
    private readonly notificationService: NotificationService,
  ) {}

  reserveMedicine(dto: ReserveMedicineDto): ReservationResult {
    const medicine = this.medicinesService.getById(dto.medicineId);
    if (!medicine) {
      throw new NotFoundException(`Medicine ${dto.medicineId} not found`);
    }

    const offer = this.availabilityService.getOfferByMedicineAndPharmacy(
      dto.medicineId,
      dto.pharmacyId,
    );
    if (!offer) {
      throw new NotFoundException(
        `No offer for medicine ${dto.medicineId} in pharmacy ${dto.pharmacyId}`,
      );
    }

    const reservation = this.reservationService.createReservation({
      offer,
      quantity: dto.quantity ?? 1,
      userId: dto.userId,
      contact: dto.contact,
    });

    const notification = this.notificationService.sendReservationConfirmation({
      channel: dto.channel ?? 'email',
      contact: dto.contact,
      medicineName: medicine.name,
      pharmacyName: offer.pharmacyName,
      reservationId: reservation.id,
    });

    return {
      reservationId: reservation.id,
      status: 'CONFIRMED',
      medicine: medicine.name,
      pharmacy: offer.pharmacyName,
      quantity: reservation.quantity,
      notification,
    };
  }
}
