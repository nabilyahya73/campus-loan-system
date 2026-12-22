import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import { ILab, ILabRepository } from "./interfaces/lab.interface.js";

export class LabRepository implements ILabRepository {
  async findAll(): Promise<ILab[]> {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM labs");
    return rows as ILab[];
  }

  async findById(id: number): Promise<ILab | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM labs WHERE id = ?",
      [id],
    );
    return (rows[0] as ILab) || null;
  }

  async findByName(name: string): Promise<ILab | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM labs WHERE name = ?",
      [name],
    );
    return (rows[0] as ILab) || null;
  }

  async create(data: Omit<ILab, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO labs (name) VALUES (?)",
      [data.name],
    );
    return result.insertId;
  }

  async update(id: number, data: Partial<Omit<ILab, "id">>): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE labs SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM labs WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
