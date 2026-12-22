import { Router } from "express";
import { LoanController } from "../controllers/loan.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, LoanController.getAll);
router.get("/student/:studentId", authenticate, LoanController.getByStudent);
router.get("/:id", authenticate, LoanController.getById);
router.post("/", authenticate, LoanController.create);
router.put(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  LoanController.update,
);
router.patch(
  "/:id/status",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  LoanController.updateStatus,
);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  LoanController.delete,
);

export default router;
