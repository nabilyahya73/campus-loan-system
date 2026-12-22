import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import {
  IEquipment,
  IEquipmentRepository,
} from "./interfaces/equipment.interface.js";

export class EquipmentRepository implements IEquipmentRepository {
  async findAll(): Promise<IEquipment[]> {
    const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM equipment");
    return rows as IEquipment[];
  }

  async findById(id: number): Promise<IEquipment | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM equipment WHERE id = ?",
      [id],
    );
    return (rows[0] as IEquipment) || null;
  }

  async findByLab(labId: number): Promise<IEquipment[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM equipment WHERE lab_id = ?",
      [labId],
    );
    return rows as IEquipment[];
  }

  async findByCategory(categoryId: number): Promise<IEquipment[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM equipment WHERE category_id = ?",
      [categoryId],
    );
    return rows as IEquipment[];
  }

  async create(data: Omit<IEquipment, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO equipment (lab_id, category_id, attendant_id, name, total_stock, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.lab_id,
        data.category_id,
        data.attendant_id,
        data.name,
        data.total_stock ?? 1,
        data.description ?? null,
      ],
    );
    return result.insertId;
  }

  async update(
    id: number,
    data: Partial<Omit<IEquipment, "id">>,
  ): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE equipment SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM equipment WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
