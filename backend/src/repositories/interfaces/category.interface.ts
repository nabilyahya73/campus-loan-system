export interface ICategory {
  id: number;
  name: string;
}

export interface ICategoryRepository {
  findAll(): Promise<ICategory[]>;
  findById(id: number): Promise<ICategory | null>;
  findByName(name: string): Promise<ICategory | null>;
  create(data: Omit<ICategory, "id">): Promise<number>;
  update(id: number, data: Partial<Omit<ICategory, "id">>): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
