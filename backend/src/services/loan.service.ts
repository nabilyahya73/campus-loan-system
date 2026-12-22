import { RepositoryFactory } from "../repositories/repository.factory.js";
import {
  ILoan,
  LoanStatus,
} from "../repositories/interfaces/loan.interface.js";

const VALID_STATUSES: LoanStatus[] = [
  "PENDING",
  "APPROVED",
  "ACTIVE",
  "RETURNED",
  "REJECTED",
  "CANCELLED",
];

export class LoanService {
  private loanRepo = RepositoryFactory.create("loan");

  getAll() {
    return this.loanRepo.findAll();
  }

  getById(id: number) {
    return this.loanRepo.findById(id);
  }

  getByStudent(studentId: number) {
    return this.loanRepo.findByStudent(studentId);
  }

  create(data: Omit<ILoan, "id">) {
    if (new Date(data.start_at) >= new Date(data.end_at)) {
      throw new Error("start_at must be before end_at");
    }
    if (data.quantity !== undefined && data.quantity < 1) {
      throw new Error("quantity must be at least 1");
    }
    return this.loanRepo.create(data);
  }

  update(id: number, data: Partial<Omit<ILoan, "id">>) {
    if (data.start_at && data.end_at) {
      if (new Date(data.start_at) >= new Date(data.end_at)) {
        throw new Error("start_at must be before end_at");
      }
    }
    if (data.status && !VALID_STATUSES.includes(data.status)) {
      throw new Error("Invalid loan status");
    }
    return this.loanRepo.update(id, data);
  }

  updateStatus(id: number, status: LoanStatus) {
    if (!VALID_STATUSES.includes(status)) {
      throw new Error("Invalid loan status");
    }
    return this.loanRepo.updateStatus(id, status);
  }

  delete(id: number) {
    return this.loanRepo.delete(id);
  }
}
