export interface IEquipment {
  id: number;
  lab_id: number;
  category_id: number;
  attendant_id: number;
  name: string;
  total_stock: number;
  description: string | null;
}

export interface IEquipmentRepository {
  findAll(): Promise<IEquipment[]>;
  findById(id: number): Promise<IEquipment | null>;
  findByLab(labId: number): Promise<IEquipment[]>;
  findByCategory(categoryId: number): Promise<IEquipment[]>;
  create(data: Omit<IEquipment, "id">): Promise<number>;
  update(id: number, data: Partial<Omit<IEquipment, "id">>): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
