import { Injectable } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import type {
  OfferSortType,
  PharmacyOffer,
} from './models/pharmacy-offer.model';
import { OfferSortContext } from './strategies/offer-sort.context';

@Injectable()
export class OfferSearchService {
  constructor(
    private readonly availabilityService: AvailabilityService,
    private readonly sortContext: OfferSortContext,
  ) {}

  searchOffers(
    medicineId: number,
    sortBy: OfferSortType = 'relevance',
  ): PharmacyOffer[] {
    const offers = this.availabilityService.getOffersByMedicine(medicineId);
    return this.sortContext.sort(offers, sortBy);
  }
}
