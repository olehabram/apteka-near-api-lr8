import { Injectable } from '@nestjs/common';
import type { Medicine, MedicineRepository } from './medicine.repository';

@Injectable()
export class InMemoryMedicineRepository implements MedicineRepository {
  private readonly medicines: Medicine[] = [
    { id: 1, name: 'Aspirin' },
    { id: 2, name: 'Paracetamol' },
    { id: 3, name: 'Ibuprofen' },
    { id: 4, name: 'Nurofen' },
  ];

  searchByName(query: string): Medicine[] {
    const normalizedQuery = (query ?? '').trim().toLowerCase();

    if (normalizedQuery.length < 2) {
      return [];
    }

    return this.medicines.filter((medicine) =>
      medicine.name.toLowerCase().includes(normalizedQuery),
    );
  }

  findById(id: number): Medicine | null {
    return this.medicines.find((medicine) => medicine.id === id) ?? null;
  }
}
