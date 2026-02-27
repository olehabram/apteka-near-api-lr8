import { Injectable } from '@nestjs/common';
import type { PharmacyOffer } from '../models/pharmacy-offer.model';
import type { OfferSortStrategy } from './offer-sort.strategy';

@Injectable()
export class SortByPriceStrategy implements OfferSortStrategy {
  readonly type = 'price' as const;

  sort(offers: PharmacyOffer[]): PharmacyOffer[] {
    return [...offers].sort(
      (a, b) => a.price - b.price || a.distanceKm - b.distanceKm,
    );
  }
}
