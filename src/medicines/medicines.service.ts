import { Inject, Injectable } from '@nestjs/common';
import {
  MEDICINE_REPOSITORY,
  type Medicine,
  type MedicineRepository,
} from './repositories/medicine.repository';

@Injectable()
export class MedicinesService {
  constructor(
    @Inject(MEDICINE_REPOSITORY)
    private readonly medicineRepository: MedicineRepository,
  ) {}

  search(q: string): Medicine[] {
    return this.medicineRepository.searchByName(q);
  }

  getById(id: number): Medicine | null {
    return this.medicineRepository.findById(id);
  }
}
