import { Request, Response, NextFunction } from "express";
import { CategoryService } from "../services/category.service.js";

const categoryService = new CategoryService();

export class CategoryController {
  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await categoryService.getAll();
      res.status(200).json(categories);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid category id" });
      }

      const category = await categoryService.getById(id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.status(200).json(category);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ message: "Category name is required" });
      }

      const id = await categoryService.create({ name });
      res.status(201).json({ id, message: "Category created" });
    } catch (error: any) {
      if (error.message === "Category name already exists") {
        return res.status(409).json({ message: error.message });
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid category id" });
      }

      const updated = await categoryService.update(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.status(200).json({ message: "Category updated" });
    } catch (error: any) {
      if (error.message === "Category name already exists") {
        return res.status(409).json({ message: error.message });
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid category id" });
      }

      const deleted = await categoryService.delete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.status(200).json({ message: "Category deleted" });
    } catch (error) {
      next(error);
    }
  }
}
