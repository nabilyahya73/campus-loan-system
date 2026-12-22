import { RepositoryFactory } from "../repositories/repository.factory.js";
import { IEquipment } from "../repositories/interfaces/equipment.interface.js";

export class EquipmentService {
  private equipmentRepo = RepositoryFactory.create("equipment");

  getAll() {
    return this.equipmentRepo.findAll();
  }

  getById(id: number) {
    return this.equipmentRepo.findById(id);
  }

  getByLab(labId: number) {
    return this.equipmentRepo.findByLab(labId);
  }

  getByCategory(categoryId: number) {
    return this.equipmentRepo.findByCategory(categoryId);
  }

  create(data: Omit<IEquipment, "id">) {
    return this.equipmentRepo.create(data);
  }

  update(id: number, data: Partial<Omit<IEquipment, "id">>) {
    return this.equipmentRepo.update(id, data);
  }

  delete(id: number) {
    return this.equipmentRepo.delete(id);
  }
}
