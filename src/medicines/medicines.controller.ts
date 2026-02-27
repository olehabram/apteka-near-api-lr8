import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { ReserveMedicineDto } from './dto/reserve-medicine.dto';
import { ReservationFacade } from './facades/reservation.facade';
import { MedicinesService } from './medicines.service';
import type { OfferSortType } from './models/pharmacy-offer.model';
import { OfferSearchService } from './offer-search.service';

@Controller('medicines')
export class MedicinesController {
  constructor(
    private readonly medicinesService: MedicinesService,
    private readonly offerSearchService: OfferSearchService,
    private readonly reservationFacade: ReservationFacade,
    private readonly availabilityService: AvailabilityService,
  ) {}

  @Get('search')
  search(@Query('q') q = '') {
    return {
      q,
      results: this.medicinesService.search(q),
    };
  }

  @Get('offers')
  searchOffers(
    @Query('medicineId') medicineId = '0',
    @Query('sort') sort = 'relevance',
  ) {
    const numericMedicineId = Number(medicineId);
    const normalizedSort = this.parseSort(sort);

    return {
      medicineId: numericMedicineId,
      sort: normalizedSort,
      results: this.offerSearchService.searchOffers(
        numericMedicineId,
        normalizedSort,
      ),
    };
  }

  @Post('reserve')
  reserve(@Body() dto: ReserveMedicineDto) {
    return this.reservationFacade.reserveMedicine(dto);
  }

  @Get('offers/manual')
  searchOffersManual(@Query('medicineId') medicineId = '0') {
    const numericMedicineId = Number(medicineId);
    const offers =
      this.availabilityService.getOffersByMedicine(numericMedicineId);

    return {
      medicineId: numericMedicineId,
      results: offers,
    };
  }

  private parseSort(sort: string): OfferSortType {
    if (sort === 'price' || sort === 'distance' || sort === 'relevance') {
      return sort;
    }

    return 'relevance';
  }
}
