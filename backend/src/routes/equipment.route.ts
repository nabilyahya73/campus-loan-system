import { Router } from "express";
import { EquipmentController } from "../controllers/equipment.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, EquipmentController.getAll);
router.get("/lab/:labId", authenticate, EquipmentController.getByLab);
router.get(
  "/category/:categoryId",
  authenticate,
  EquipmentController.getByCategory,
);
router.get("/:id", authenticate, EquipmentController.getById);
router.post(
  "/",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  EquipmentController.create,
);
router.put(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  EquipmentController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN", "ATTENDANT"),
  EquipmentController.delete,
);

export default router;
