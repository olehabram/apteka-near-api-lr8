export type OfferSortType = 'price' | 'distance' | 'relevance';

export interface PharmacyOffer {
  pharmacyId: number;
  pharmacyName: string;
  medicineId: number;
  price: number;
  distanceKm: number;
  stock: number;
}
