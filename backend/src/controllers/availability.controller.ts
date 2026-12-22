import { Request, Response, NextFunction } from "express";
import { AvailabilityService } from "../services/availability.service.js";

const availabilityService = new AvailabilityService();

export class AvailabilityController {
  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const slots = await availabilityService.getAll();
      res.status(200).json(slots);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid availability id" });
      }

      const slot = await availabilityService.getById(id);
      if (!slot) {
        return res.status(404).json({ message: "Availability not found" });
      }
      res.status(200).json(slot);
    } catch (error) {
      next(error);
    }
  }

  static async getByEquipment(req: Request, res: Response, next: NextFunction) {
    try {
      const equipmentId = Number(req.params.equipmentId);
      if (Number.isNaN(equipmentId)) {
        return res.status(400).json({ message: "Invalid equipment id" });
      }

      const slots = await availabilityService.getByEquipment(equipmentId);
      res.status(200).json(slots);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { equipment_id, start_at, end_at } = req.body;
      if (!equipment_id || !start_at || !end_at) {
        return res.status(400).json({
          message: "equipment_id, start_at, and end_at are required",
        });
      }

      const id = await availabilityService.create({
        equipment_id,
        start_at,
        end_at,
      });
      res.status(201).json({ id, message: "Availability created" });
    } catch (error: any) {
      if (error.message === "start_at must be before end_at") {
        return res.status(400).json({ message: error.message });
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid availability id" });
      }

      const updated = await availabilityService.update(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Availability not found" });
      }
      res.status(200).json({ message: "Availability updated" });
    } catch (error: any) {
      if (error.message === "start_at must be before end_at") {
        return res.status(400).json({ message: error.message });
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid availability id" });
      }

      const deleted = await availabilityService.delete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Availability not found" });
      }
      res.status(200).json({ message: "Availability deleted" });
    } catch (error) {
      next(error);
    }
  }
}
