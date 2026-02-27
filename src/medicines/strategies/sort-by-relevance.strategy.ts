import { Injectable } from '@nestjs/common';
import type { PharmacyOffer } from '../models/pharmacy-offer.model';
import type { OfferSortStrategy } from './offer-sort.strategy';

@Injectable()
export class SortByRelevanceStrategy implements OfferSortStrategy {
  readonly type = 'relevance' as const;

  sort(offers: PharmacyOffer[]): PharmacyOffer[] {
    return [...offers].sort(
      (a, b) =>
        b.stock - a.stock || a.distanceKm - b.distanceKm || a.price - b.price,
    );
  }
}
