import { RepositoryFactory } from "../repositories/repository.factory.js";
import { ILab } from "../repositories/interfaces/lab.interface.js";

export class LabService {
  private labRepo = RepositoryFactory.create("lab");

  getAll() {
    return this.labRepo.findAll();
  }

  getById(id: number) {
    return this.labRepo.findById(id);
  }

  async create(data: Omit<ILab, "id">) {
    const existing = await this.labRepo.findByName(data.name);
    if (existing) {
      throw new Error("Lab name already exists");
    }
    return this.labRepo.create(data);
  }

  async update(id: number, data: Partial<Omit<ILab, "id">>) {
    if (data.name) {
      const existing = await this.labRepo.findByName(data.name);
      if (existing && existing.id !== id) {
        throw new Error("Lab name already exists");
      }
    }
    return this.labRepo.update(id, data);
  }

  delete(id: number) {
    return this.labRepo.delete(id);
  }
}
