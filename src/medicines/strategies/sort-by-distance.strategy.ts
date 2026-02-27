import { Injectable } from '@nestjs/common';
import type { PharmacyOffer } from '../models/pharmacy-offer.model';
import type { OfferSortStrategy } from './offer-sort.strategy';

@Injectable()
export class SortByDistanceStrategy implements OfferSortStrategy {
  readonly type = 'distance' as const;

  sort(offers: PharmacyOffer[]): PharmacyOffer[] {
    return [...offers].sort(
      (a, b) => a.distanceKm - b.distanceKm || a.price - b.price,
    );
  }
}
