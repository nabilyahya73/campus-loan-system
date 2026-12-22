import { Request, Response, NextFunction } from "express";
import { LoanService } from "../services/loan.service.js";
import { AuthRequest } from "../middlewares/auth.middleware.js";

const loanService = new LoanService();

export class LoanController {
  static async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const loans = await loanService.getAll();
      res.status(200).json(loans);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid loan id" });
      }

      const loan = await loanService.getById(id);
      if (!loan) {
        return res.status(404).json({ message: "Loan not found" });
      }
      res.status(200).json(loan);
    } catch (error) {
      next(error);
    }
  }

  static async getByStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const studentId = Number(req.params.studentId);
      if (Number.isNaN(studentId)) {
        return res.status(400).json({ message: "Invalid student id" });
      }

      const loans = await loanService.getByStudent(studentId);
      res.status(200).json(loans);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const {
        student_id,
        equipment_id,
        availability_id,
        quantity,
        start_at,
        end_at,
      } = req.body;

      const resolvedStudentId = student_id ?? req.user?.id;

      if (
        !resolvedStudentId ||
        !equipment_id ||
        !availability_id ||
        !start_at ||
        !end_at
      ) {
        return res.status(400).json({
          message:
            "student_id, equipment_id, availability_id, start_at, and end_at are required",
        });
      }

      const id = await loanService.create({
        student_id: resolvedStudentId,
        equipment_id,
        availability_id,
        quantity: quantity ?? 1,
        start_at,
        end_at,
        status: "PENDING",
      });
      res.status(201).json({ id, message: "Loan created" });
    } catch (error: any) {
      if (
        error.message === "start_at must be before end_at" ||
        error.message === "quantity must be at least 1"
      ) {
        return res.status(400).json({ message: error.message });
      }
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid loan id" });
      }

      const updated = await loanService.update(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Loan not found" });
      }
      res.status(200).json({ message: "Loan updated" });
    } catch (error: any) {
      if (
        error.message === "start_at must be before end_at" ||
        error.message === "Invalid loan status"
      ) {
        return res.status(400).json({ message: error.message });
      }
      next(error);
    }
  }

  static async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid loan id" });
      }

      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ message: "status is required" });
      }

      const updated = await loanService.updateStatus(id, status);
      if (!updated) {
        return res.status(404).json({ message: "Loan not found" });
      }
      res.status(200).json({ message: "Loan status updated" });
    } catch (error: any) {
      if (error.message === "Invalid loan status") {
        return res.status(400).json({ message: error.message });
      }
      next(error);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid loan id" });
      }

      const deleted = await loanService.delete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Loan not found" });
      }
      res.status(200).json({ message: "Loan deleted" });
    } catch (error) {
      next(error);
    }
  }
}
