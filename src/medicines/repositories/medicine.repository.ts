export interface Medicine {
  id: number;
  name: string;
}

export interface MedicineRepository {
  searchByName(query: string): Medicine[];
  findById(id: number): Medicine | null;
}

export const MEDICINE_REPOSITORY = Symbol('MEDICINE_REPOSITORY');
