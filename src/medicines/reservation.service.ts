import { BadRequestException, Injectable } from '@nestjs/common';
import type { PharmacyOffer } from './models/pharmacy-offer.model';
import type { Reservation } from './models/reservation.model';

@Injectable()
export class ReservationService {
  private sequence = 1;
  private readonly reservations: Reservation[] = [];

  createReservation(params: {
    offer: PharmacyOffer;
    quantity: number;
    userId: string;
    contact: string;
  }): Reservation {
    if (params.quantity < 1) {
      throw new BadRequestException('Quantity must be at least 1');
    }

    if (params.quantity > params.offer.stock) {
      throw new BadRequestException('Not enough stock in selected pharmacy');
    }

    const reservation: Reservation = {
      id: `RES-${Date.now()}-${this.sequence++}`,
      medicineId: params.offer.medicineId,
      pharmacyId: params.offer.pharmacyId,
      quantity: params.quantity,
      userId: params.userId,
      contact: params.contact,
      createdAt: new Date().toISOString(),
    };

    this.reservations.push(reservation);
    return reservation;
  }
}
