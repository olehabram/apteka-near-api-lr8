import { Injectable } from '@nestjs/common';
import type {
  OfferSortType,
  PharmacyOffer,
} from '../models/pharmacy-offer.model';
import type { OfferSortStrategy } from './offer-sort.strategy';
import { SortByDistanceStrategy } from './sort-by-distance.strategy';
import { SortByPriceStrategy } from './sort-by-price.strategy';
import { SortByRelevanceStrategy } from './sort-by-relevance.strategy';

@Injectable()
export class OfferSortContext {
  private readonly strategyMap: Record<OfferSortType, OfferSortStrategy>;

  constructor(
    priceStrategy: SortByPriceStrategy,
    distanceStrategy: SortByDistanceStrategy,
    relevanceStrategy: SortByRelevanceStrategy,
  ) {
    this.strategyMap = {
      price: priceStrategy,
      distance: distanceStrategy,
      relevance: relevanceStrategy,
    };
  }

  sort(
    offers: PharmacyOffer[],
    sortBy: OfferSortType = 'relevance',
  ): PharmacyOffer[] {
    return this.strategyMap[sortBy].sort(offers);
  }
}
