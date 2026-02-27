import type {
  OfferSortType,
  PharmacyOffer,
} from '../models/pharmacy-offer.model';

export interface OfferSortStrategy {
  readonly type: OfferSortType;
  sort(offers: PharmacyOffer[]): PharmacyOffer[];
}
