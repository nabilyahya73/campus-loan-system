import { Request, Response, NextFunction } from "express";
import { EquipmentService } from "../services/equipment.service.js";

const equipmentService = new EquipmentService();

export class EquipmentController {
  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const items = await equipmentService.getAll();
      res.status(200).json(items);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await equipmentService.getById(Number(req.params.id));
      if (!item) {
        return res.status(404).json({ message: "Equipment not found" });
      }
      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  }

  static async getByLab(req: Request, res: Response, next: NextFunction) {
    try {
      const items = await equipmentService.getByLab(Number(req.params.labId));
      res.status(200).json(items);
    } catch (error) {
      next(error);
    }
  }

  static async getByCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const items = await equipmentService.getByCategory(
        Number(req.params.categoryId)
      );
      res.status(200).json(items);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { lab_id, category_id, attendant_id, name, total_stock, description } =
        req.body;
      if (!lab_id || !category_id || !attendant_id || !name) {
        return res.status(400).json({
          message: "lab_id, category_id, attendant_id, and name are required",
        });
      }

      const id = await equipmentService.create({
        lab_id,
        category_id,
        attendant_id,
        name,
        total_stock: total_stock ?? 1,
        description: description ?? null,
      });
      res.status(201).json({ id, message: "Equipment created" });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await equipmentService.update(
        Number(req.params.id),
        req.body
      );
      if (!updated) {
        return res.status(404).json({ message: "Equipment not found" });
      }
      res.status(200).json({ message: "Equipment updated" });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await equipmentService.delete(Number(req.params.id));
      if (!deleted) {
        return res.status(404).json({ message: "Equipment not found" });
      }
      res.status(200).json({ message: "Equipment deleted" });
    } catch (error) {
      next(error);
    }
  }
}