import { IUserRepository } from "./interfaces/user.interface.js";
import { ILabRepository } from "./interfaces/lab.interface.js";
import { IEquipmentRepository } from "./interfaces/equipment.interface.js";
import { UserRepository } from "./user.repository.js";
import { LabRepository } from "./lab.repository.js";
import { EquipmentRepository } from "./equipment.repository.js";

export type RepositoryType = "user" | "lab" | "equipment";

export class RepositoryFactory {
  static create(type: "user"): IUserRepository;
  static create(type: "lab"): ILabRepository;
  static create(type: "equipment"): IEquipmentRepository;
  static create(type: RepositoryType) {
    switch (type) {
      case "user":
        return new UserRepository();
      case "lab":
        return new LabRepository();
      case "equipment":
        return new EquipmentRepository();
      default:
        throw new Error(`Unknown repository type: ${type}`);
    }
  }
}
