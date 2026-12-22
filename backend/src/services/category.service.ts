import { RepositoryFactory } from "../repositories/repository.factory.js";
import { ICategory } from "../repositories/interfaces/category.interface.js";

export class CategoryService {
  private categoryRepo = RepositoryFactory.create("category");

  getAll() {
    return this.categoryRepo.findAll();
  }

  getById(id: number) {
    return this.categoryRepo.findById(id);
  }

  async create(data: Omit<ICategory, "id">) {
    const existing = await this.categoryRepo.findByName(data.name);
    if (existing) {
      throw new Error("Category name already exists");
    }
    return this.categoryRepo.create(data);
  }

  async update(id: number, data: Partial<Omit<ICategory, "id">>) {
    if (data.name) {
      const existing = await this.categoryRepo.findByName(data.name);
      if (existing && existing.id !== id) {
        throw new Error("Category name already exists");
      }
    }
    return this.categoryRepo.update(id, data);
  }

  delete(id: number) {
    return this.categoryRepo.delete(id);
  }
}
