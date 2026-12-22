import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { RepositoryFactory } from "../repositories/repository.factory.js";
import { IUser } from "../repositories/interfaces/user.interface.js";

export class UserService {
  private userRepo = RepositoryFactory.create("user");

  getAll() {
    return this.userRepo.findAll();
  }

  getById(id: number) {
    return this.userRepo.findById(id);
  }

  async register(data: Omit<IUser, "id">) {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) {
      throw new Error("Email already in use");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const id = await this.userRepo.create({
      ...data,
      password: hashedPassword,
    });

    const user = await this.userRepo.findById(id);
    const token = this.generateToken(id, data.email, data.role);

    return { user, token };
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid email or password");
    }

    const token = this.generateToken(user.id, user.email, user.role);
    const { password: _password, ...safeUser } = user;

    return { user: safeUser, token };
  }

  async update(id: number, data: Partial<Omit<IUser, "id">>) {
    const updateData = { ...data };
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }
    return this.userRepo.update(id, updateData);
  }

  delete(id: number) {
    return this.userRepo.delete(id);
  }

  private generateToken(id: number, email: string, role: string): string {
    const secret = process.env.JWT_SECRET || "default_secret";
    const expiresIn = (process.env.JWT_EXPIRES_IN ||
      "7d") as SignOptions["expiresIn"];
    return jwt.sign({ id, email, role }, secret, { expiresIn });
  }
}
