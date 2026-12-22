export type UserRole = "STUDENT" | "ATTENDANT" | "ADMIN";

export interface IUser {
  id: number;
  full_name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type SafeUser = Omit<IUser, "password">;

export interface IUserRepository {
  findAll(): Promise<SafeUser[]>;
  findById(id: number): Promise<SafeUser | null>;
  findByEmail(email: string): Promise<IUser | null>;
  create(data: Omit<IUser, "id">): Promise<number>;
  update(id: number, data: Partial<Omit<IUser, "id">>): Promise<boolean>;
  delete(id: number): Promise<boolean>;
}
