import { RepositoryFactory } from "../repositories/repository.factory.js";
import { IAvailability } from "../repositories/interfaces/availability.interface.js";

export class AvailabilityService {
  private availabilityRepo = RepositoryFactory.create("availability");

  getAll() {
    return this.availabilityRepo.findAll();
  }

  getById(id: number) {
    return this.availabilityRepo.findById(id);
  }

  getByEquipment(equipmentId: number) {
    return this.availabilityRepo.findByEquipment(equipmentId);
  }

  create(data: Omit<IAvailability, "id">) {
    if (new Date(data.start_at) >= new Date(data.end_at)) {
      throw new Error("start_at must be before end_at");
    }
    return this.availabilityRepo.create(data);
  }

  update(id: number, data: Partial<Omit<IAvailability, "id">>) {
    if (data.start_at && data.end_at) {
      if (new Date(data.start_at) >= new Date(data.end_at)) {
        throw new Error("start_at must be before end_at");
      }
    }
    return this.availabilityRepo.update(id, data);
  }

  delete(id: number) {
    return this.availabilityRepo.delete(id);
  }
}
