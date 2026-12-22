import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service.js";
import { AuthRequest } from "../middlewares/auth.middleware.js";

const userService = new UserService();

export class UserController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { full_name, email, password, role } = req.body;
      if (!full_name || !email || !password || !role) {
        return res
          .status(400)
          .json({
            message: "full_name, email, password, and role are required",
          });
      }

      const result = await userService.register({
        full_name,
        email,
        password,
        role,
      });
      res.status(201).json({
        message: "User registered successfully",
        token: result.token,
        user: result.user,
      });
    } catch (error: any) {
      if (error.message === "Email already in use") {
        return res.status(409).json({ message: error.message });
      }
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "email and password are required" });
      }

      const result = await userService.login(email, password);
      res.status(200).json({
        message: "Login successful",
        token: result.token,
        user: result.user,
      });
    } catch (error: any) {
      if (error.message === "Invalid email or password") {
        return res.status(401).json({ message: error.message });
      }
      next(error);
    }
  }

  static async getMe(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) return res.status(401).json({ message: "Unauthorized" });
      const user = await userService.getById(req.user.id);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.getAll();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getById(Number(req.params.id));
      if (!user) return res.status(404).json({ message: "User not found" });
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await userService.update(Number(req.params.id), req.body);
      if (!updated) return res.status(404).json({ message: "User not found" });
      res.status(200).json({ message: "User updated" });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await userService.delete(Number(req.params.id));
      if (!deleted) return res.status(404).json({ message: "User not found" });
      res.status(200).json({ message: "User deleted" });
    } catch (error) {
      next(error);
    }
  }
}
