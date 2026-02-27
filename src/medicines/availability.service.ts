import { Injectable } from '@nestjs/common';
import type { PharmacyOffer } from './models/pharmacy-offer.model';

@Injectable()
export class AvailabilityService {
  private readonly offers: PharmacyOffer[] = [
    {
      pharmacyId: 101,
      pharmacyName: 'Apteka 911',
      medicineId: 1,
      price: 95,
      distanceKm: 0.8,
      stock: 7,
    },
    {
      pharmacyId: 102,
      pharmacyName: 'D.S.',
      medicineId: 1,
      price: 89,
      distanceKm: 1.6,
      stock: 3,
    },
    {
      pharmacyId: 103,
      pharmacyName: 'ANC',
      medicineId: 1,
      price: 99,
      distanceKm: 0.5,
      stock: 10,
    },
    {
      pharmacyId: 101,
      pharmacyName: 'Apteka 911',
      medicineId: 2,
      price: 120,
      distanceKm: 0.8,
      stock: 4,
    },
    {
      pharmacyId: 104,
      pharmacyName: 'Bazhaye Zdorovya',
      medicineId: 2,
      price: 110,
      distanceKm: 2.4,
      stock: 9,
    },
    {
      pharmacyId: 103,
      pharmacyName: 'ANC',
      medicineId: 3,
      price: 150,
      distanceKm: 0.5,
      stock: 2,
    },
  ];

  getOffersByMedicine(medicineId: number): PharmacyOffer[] {
    return this.offers
      .filter((offer) => offer.medicineId === medicineId)
      .map((offer) => ({ ...offer }));
  }

  getOfferByMedicineAndPharmacy(
    medicineId: number,
    pharmacyId: number,
  ): PharmacyOffer | null {
    return (
      this.offers.find(
        (offer) =>
          offer.medicineId === medicineId && offer.pharmacyId === pharmacyId,
      ) ?? null
    );
  }
}
