import { IUserRepository } from "./interfaces/user.interface.js";
import { ILabRepository } from "./interfaces/lab.interface.js";
import { ICategoryRepository } from "./interfaces/category.interface.js";
import { IEquipmentRepository } from "./interfaces/equipment.interface.js";
import { UserRepository } from "./user.repository.js";
import { LabRepository } from "./lab.repository.js";
import { CategoryRepository } from "./category.repository.js";
import { EquipmentRepository } from "./equipment.repository.js";

export type RepositoryType = "user" | "lab" | "category" | "equipment";

export class RepositoryFactory {
  static create(type: "user"): IUserRepository;
  static create(type: "lab"): ILabRepository;
  static create(type: "category"): ICategoryRepository;
  static create(type: "equipment"): IEquipmentRepository;
  static create(type: RepositoryType) {
    switch (type) {
      case "user":
        return new UserRepository();
      case "lab":
        return new LabRepository();
      case "category":
        return new CategoryRepository();
      case "equipment":
        return new EquipmentRepository();
      default:
        throw new Error(`Unknown repository type: ${type}`);
    }
  }
}
