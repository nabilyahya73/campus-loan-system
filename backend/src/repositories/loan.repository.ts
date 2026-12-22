import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import {
  ILoan,
  ILoanRepository,
  LoanStatus,
} from "./interfaces/loan.interface.js";

export class LoanRepository implements ILoanRepository {
  async findAll(): Promise<ILoan[]> {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM loans");
    return rows as ILoan[];
  }

  async findById(id: number): Promise<ILoan | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM loans WHERE id = ?",
      [id],
    );
    return (rows[0] as ILoan) || null;
  }

  async findByStudent(studentId: number): Promise<ILoan[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM loans WHERE student_id = ?",
      [studentId],
    );
    return rows as ILoan[];
  }

  async create(data: Omit<ILoan, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO loans (student_id, equipment_id, availability_id, quantity, start_at, end_at, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.student_id,
        data.equipment_id,
        data.availability_id,
        data.quantity ?? 1,
        data.start_at,
        data.end_at,
        data.status ?? "PENDING",
      ],
    );
    return result.insertId;
  }

  async update(id: number, data: Partial<Omit<ILoan, "id">>): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE loans SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async updateStatus(id: number, status: LoanStatus): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE loans SET status = ? WHERE id = ?",
      [status, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM loans WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
