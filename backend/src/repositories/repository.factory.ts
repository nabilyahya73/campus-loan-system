import { IUserRepository } from "./interfaces/user.interface.js";
import { ILabRepository } from "./interfaces/lab.interface.js";
import { UserRepository } from "./user.repository.js";
import { LabRepository } from "./lab.repository.js";

export type RepositoryType = "user" | "lab";

export class RepositoryFactory {
  static create(type: "user"): IUserRepository;
  static create(type: "lab"): ILabRepository;
  static create(type: RepositoryType) {
    switch (type) {
      case "user":
        return new UserRepository();
      case "lab":
        return new LabRepository();
      default:
        throw new Error(`Unknown repository type: ${type}`);
    }
  }
}
