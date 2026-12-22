import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/db.js";
import {
  IUser,
  IUserRepository,
  SafeUser,
} from "./interfaces/user.interface.js";

export class UserRepository implements IUserRepository {
  async findAll(): Promise<SafeUser[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, full_name, email, role FROM users",
    );
    return rows as SafeUser[];
  }

  async findById(id: number): Promise<SafeUser | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, full_name, email, role FROM users WHERE id = ?",
      [id],
    );
    return (rows[0] as SafeUser) || null;
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, full_name, email, password, role FROM users WHERE email = ?",
      [email],
    );
    return (rows[0] as IUser) || null;
  }

  async create(data: Omit<IUser, "id">): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)",
      [data.full_name, data.email, data.password, data.role],
    );
    return result.insertId;
  }

  async update(id: number, data: Partial<Omit<IUser, "id">>): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "UPDATE users SET ? WHERE id = ?",
      [data, id],
    );
    return result.affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      "DELETE FROM users WHERE id = ?",
      [id],
    );
    return result.affectedRows > 0;
  }
}
