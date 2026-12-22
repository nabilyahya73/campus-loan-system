import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import {
  IAvailability,
  IAvailabilityRepository,
} from "./interfaces/availability.interface.js";

export class AvailabilityRepository implements IAvailabilityRepository {
  async findAll(): Promise<IAvailability[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM availability",
    );
    return rows as IAvailability[];
  }

  async findById(id: number): Promise<IAvailability | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM availability WHERE id = ?",
      [id],
    );
    return (rows[0] as IAvailability) || null;
  }

  async findByEquipment(equipmentId: number): Promise<IAvailability[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM availability WHERE equipment_id = ?",
      [equipmentId],
    );
    return rows as IAvailability[];
  }

  async create(data: Omit<IAvailability, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO availability (equipment_id, start_at, end_at) VALUES (?, ?, ?)",
      [data.equipment_id, data.start_at, data.end_at],
    );
    return result.insertId;
  }

  async update(
    id: number,
    data: Partial<Omit<IAvailability, "id">>,
  ): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE availability SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM availability WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
