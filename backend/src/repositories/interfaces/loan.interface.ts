export type LoanStatus =
  | "PENDING"
  | "APPROVED"
  | "ACTIVE"
  | "RETURNED"
  | "REJECTED"
  | "CANCELLED";

export interface ILoan {
  id: number;
  student_id: number;
  equipment_id: number;
  availability_id: number;
  quantity: number;
  start_at: Date | string;
  end_at: Date | string;
  status: LoanStatus;
}

export interface ILoanRepository {
  findAll(): Promise<ILoan[]>;
  findById(id: number): Promise<ILoan | null>;
  findByStudent(studentId: number): Promise<ILoan[]>;
  create(data: Omit<ILoan, "id">): Promise<number>;
  update(id: number, data: Partial<Omit<ILoan, "id">>): Promise<boolean>;
  updateStatus(id: number, status: LoanStatus): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
