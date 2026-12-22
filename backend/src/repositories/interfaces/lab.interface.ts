export interface ILab {
  id: number;
  name: string;
}

export interface ILabRepository {
  findAll(): Promise<ILab[]>;
  findById(id: number): Promise<ILab | null>;
  findByName(name: string): Promise<ILab | null>;
  create(data: Omit<ILab, "id">): Promise<number>;
  update(id: number, data: Partial<Omit<ILab, "id">>): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
