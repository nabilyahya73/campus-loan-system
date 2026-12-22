import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import {
  ICategory,
  ICategoryRepository,
} from "./interfaces/category.interface.js";

export class CategoryRepository implements ICategoryRepository {
  async findAll(): Promise<ICategory[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories",
    );
    return rows as ICategory[];
  }

  async findById(id: number): Promise<ICategory | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories WHERE id = ?",
      [id],
    );
    return (rows[0] as ICategory) || null;
  }

  async findByName(name: string): Promise<ICategory | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories WHERE name = ?",
      [name],
    );
    return (rows[0] as ICategory) || null;
  }

  async create(data: Omit<ICategory, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO categories (name) VALUES (?)",
      [data.name],
    );
    return result.insertId;
  }

  async update(
    id: number,
    data: Partial<Omit<ICategory, "id">>,
  ): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE categories SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM categories WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
