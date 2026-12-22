export interface IAvailability {
  id: number;
  equipment_id: number;
  start_at: Date | string;
  end_at: Date | string;
}

export interface IAvailabilityRepository {
  findAll(): Promise<IAvailability[]>;
  findById(id: number): Promise<IAvailability | null>;
  findByEquipment(equipmentId: number): Promise<IAvailability[]>;
  create(data: Omit<IAvailability, "id">): Promise<number>;
  update(
    id: number,
    data: Partial<Omit<IAvailability, "id">>,
  ): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
