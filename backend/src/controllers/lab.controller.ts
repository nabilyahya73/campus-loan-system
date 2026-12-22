import { Request, Response, NextFunction } from "express";
import { LabService } from "../services/lab.service.js";

const labService = new LabService();

export class LabController {
  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const labs = await labService.getAll();
      res.status(200).json(labs);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const lab = await labService.getById(Number(req.params.id));
      if (!lab) return res.status(404).json({ message: "Lab not found" });
      res.status(200).json(lab);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ message: "Lab name is required" });
      }
      const id = await labService.create({ name });
      res.status(201).json({ id, message: "Lab created" });
    } catch (error: any) {
      if (error.message === "Lab name already exists") {
        return res.status(409).json({ message: error.message });
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await labService.update(Number(req.params.id), req.body);
      if (!updated) return res.status(404).json({ message: "Lab not found" });
      res.status(200).json({ message: "Lab updated" });
    } catch (error: any) {
      if (error.message === "Lab name already exists") {
        return res.status(409).json({ message: error.message });
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const deleted = await labService.delete(Number(req.params.id));
      if (!deleted) return res.status(404).json({ message: "Lab not found" });
      res.status(200).json({ message: "Lab deleted" });
    } catch (error) {
      next(error);
    }
  }
}
